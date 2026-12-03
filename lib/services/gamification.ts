import { and, eq, gte, lt, sql, notInArray } from "drizzle-orm";
import { db, schema } from "@/db";
import { GAMIFICATION } from "@/lib/constants";
import { notify } from "./notify";

async function setting<T>(key: string, fallback: T): Promise<T> {
  const row = await db.query.systemSettings.findFirst({ where: eq(schema.systemSettings.key, key) });
  return (row?.value as T) ?? fallback;
}

function startOfDay(d = new Date()) {
  const x = new Date(d);
  x.setHours(0, 0, 0, 0);
  return x;
}

/** Points earned today that count toward the daily cap (earning activities only). */
async function earnedToday(userId: string) {
  const [r] = await db
    .select({ s: sql<number>`coalesce(sum(${schema.pointTransactions.amount}),0)` })
    .from(schema.pointTransactions)
    .where(and(
      eq(schema.pointTransactions.userId, userId),
      gte(schema.pointTransactions.createdAt, startOfDay()),
      sql`${schema.pointTransactions.amount} > 0`,
      notInArray(schema.pointTransactions.sourceType, ["ADJUST", "REFUND"]),
    ));
  return Number(r?.s ?? 0);
}

/**
 * Awards points respecting the daily cap (500/day) and sets the 1-year expiry.
 * Returns the number of points actually granted.
 */
export async function awardPoints(userId: string, amount: number, reason: string, sourceType: string, sourceId?: string) {
  if (amount <= 0) return 0;
  const cap = await setting<number>("points.dailyCap", GAMIFICATION.dailyCap);
  const months = await setting<number>("points.expiryMonths", GAMIFICATION.expiryMonths);
  const today = await earnedToday(userId);
  const granted = Math.max(0, Math.min(amount, cap - today));
  if (granted <= 0) return 0;
  const expiresAt = new Date();
  expiresAt.setMonth(expiresAt.getMonth() + months);
  await db.insert(schema.pointTransactions).values({
    userId, amount: granted, reason: granted < amount ? `${reason} (daily cap reached)` : reason, sourceType, sourceId, expiresAt,
  });
  return granted;
}

/** Writes EXPIRE transactions for earned points past their expiry that were not spent (FIFO). */
export async function expirePoints(userId: string) {
  const now = new Date();
  const [r] = await db
    .select({
      expiredEarned: sql<number>`coalesce(sum(case when ${schema.pointTransactions.amount} > 0 and ${schema.pointTransactions.expiresAt} < ${now} then ${schema.pointTransactions.amount} else 0 end),0)`,
      spent: sql<number>`coalesce(sum(case when ${schema.pointTransactions.sourceType} in ('REDEEM','ADJUST') and ${schema.pointTransactions.amount} < 0 then -${schema.pointTransactions.amount} else 0 end),0)`,
      refunded: sql<number>`coalesce(sum(case when ${schema.pointTransactions.sourceType} = 'REFUND' then ${schema.pointTransactions.amount} else 0 end),0)`,
      alreadyExpired: sql<number>`coalesce(sum(case when ${schema.pointTransactions.sourceType} = 'EXPIRE' then -${schema.pointTransactions.amount} else 0 end),0)`,
    })
    .from(schema.pointTransactions)
    .where(eq(schema.pointTransactions.userId, userId));
  const toExpire = Number(r.expiredEarned) - Math.max(0, Number(r.spent) - Number(r.refunded)) - Number(r.alreadyExpired);
  if (toExpire > 0) {
    await db.insert(schema.pointTransactions).values({ userId, amount: -toExpire, reason: "Points expired (12 months)", sourceType: "EXPIRE" });
  }
}

export async function pointBalance(userId: string) {
  await expirePoints(userId);
  const [r] = await db
    .select({ s: sql<number>`coalesce(sum(${schema.pointTransactions.amount}),0)` })
    .from(schema.pointTransactions)
    .where(eq(schema.pointTransactions.userId, userId));
  return Number(r?.s ?? 0);
}

/** Points that will expire within the next N days and are still unspent (approximation for the UI). */
export async function expiringSoon(userId: string, days = 30) {
  const until = new Date(Date.now() + days * 86400000);
  const [r] = await db
    .select({ s: sql<number>`coalesce(sum(${schema.pointTransactions.amount}),0)` })
    .from(schema.pointTransactions)
    .where(and(eq(schema.pointTransactions.userId, userId), sql`${schema.pointTransactions.amount} > 0`,
      gte(schema.pointTransactions.expiresAt, new Date()), lt(schema.pointTransactions.expiresAt, until)));
  const balance = await pointBalance(userId);
  return Math.min(Number(r?.s ?? 0), balance);
}

export function periodKey(period: string, d = new Date()) {
  if (period === "DAILY") return d.toISOString().slice(0, 10);
  if (period === "WEEKLY") {
    const t = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
    const day = t.getUTCDay() || 7;
    t.setUTCDate(t.getUTCDate() + 4 - day);
    const yearStart = new Date(Date.UTC(t.getUTCFullYear(), 0, 1));
    const week = Math.ceil(((t.getTime() - yearStart.getTime()) / 86400000 + 1) / 7);
    return `${t.getUTCFullYear()}-W${week}`;
  }
  return "ALL";
}

/** Increments mission progress for a metric and awards points when a mission is completed. */
export async function trackMission(userId: string, metric: string, inc = 1) {
  const list = await db.query.missions.findMany({ where: and(eq(schema.missions.metric, metric), eq(schema.missions.active, true)) });
  for (const m of list) {
    const key = periodKey(m.period);
    const existing = await db.query.missionProgress.findFirst({
      where: and(eq(schema.missionProgress.userId, userId), eq(schema.missionProgress.missionId, m.id), eq(schema.missionProgress.periodKey, key)),
    });
    if (existing?.completedAt) continue;
    const progress = Math.min(m.target, (existing?.progress ?? 0) + inc);
    const done = progress >= m.target;
    if (existing) {
      await db.update(schema.missionProgress).set({ progress, completedAt: done ? new Date() : null }).where(eq(schema.missionProgress.id, existing.id));
    } else {
      await db.insert(schema.missionProgress).values({ userId, missionId: m.id, periodKey: key, progress, completedAt: done ? new Date() : null });
    }
    if (done) {
      const got = await awardPoints(userId, m.points, `Mission: ${m.title}`, "MISSION", m.id);
      await notify(userId, "MISSION_COMPLETED", { mission: m.title, points: got }, "/me/missions");
    }
  }
}

/** Evaluates badge criteria and awards any newly earned badges. */
export async function checkBadges(userId: string) {
  const all = await db.query.badges.findMany();
  const owned = new Set((await db.select().from(schema.userBadges).where(eq(schema.userBadges.userId, userId))).map((b) => b.badgeId));
  const count = async (q: Promise<{ c: number }[]>) => Number((await q)[0]?.c ?? 0);
  const completedCourses = await count(db.select({ c: sql<number>`count(*)` }).from(schema.enrollments)
    .where(and(eq(schema.enrollments.userId, userId), eq(schema.enrollments.status, "COMPLETED"))));
  const selfSubmitted = await count(db.select({ c: sql<number>`count(*)` }).from(schema.assessments)
    .where(and(eq(schema.assessments.employeeId, userId), sql`${schema.assessments.selfSubmittedAt} is not null`)));
  const completedAssess = await count(db.select({ c: sql<number>`count(*)` }).from(schema.assessments)
    .where(and(eq(schema.assessments.employeeId, userId), eq(schema.assessments.status, "COMPLETED"))));
  const closedGoals = await count(db.select({ c: sql<number>`count(*)` }).from(schema.idpGoals)
    .innerJoin(schema.idps, eq(schema.idps.id, schema.idpGoals.idpId))
    .where(and(eq(schema.idps.userId, userId), eq(schema.idpGoals.status, "COMPLETED"))));
  const missionsDone = await count(db.select({ c: sql<number>`count(*)` }).from(schema.missionProgress)
    .where(and(eq(schema.missionProgress.userId, userId), sql`${schema.missionProgress.completedAt} is not null`)));
  const perfectQuiz = await count(db.select({ c: sql<number>`count(*)` }).from(schema.lessonProgress)
    .innerJoin(schema.enrollments, eq(schema.enrollments.id, schema.lessonProgress.enrollmentId))
    .where(and(eq(schema.enrollments.userId, userId), eq(schema.lessonProgress.quizScore, 5))));

  const met: Record<string, boolean> = {
    ASSESSMENT_SELF: selfSubmitted >= 1,
    ASSESSMENT_COMPLETE: completedAssess >= 1,
    FIRST_COURSE: completedCourses >= 1,
    FIVE_COURSES: completedCourses >= 5,
    IDP_GOAL: closedGoals >= 1,
    MISSIONS_10: missionsDone >= 10,
    PERFECT_QUIZ: perfectQuiz >= 1,
  };
  for (const b of all) {
    if (!owned.has(b.id) && met[b.criteria]) {
      await db.insert(schema.userBadges).values({ userId, badgeId: b.id }).onConflictDoNothing();
      await notify(userId, "BADGE_EARNED", { badge: b.name }, "/me/points");
    }
  }
}
