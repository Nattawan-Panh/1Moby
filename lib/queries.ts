import "server-only";
import { and, desc, eq, inArray, sql } from "drizzle-orm";
import { db, schema } from "@/db";
import { periodKey } from "@/lib/services/gamification";

export async function idpOverview(userId: string) {
  const idps = await db.query.idps.findMany({
    where: eq(schema.idps.userId, userId),
    orderBy: [desc(schema.idps.createdAt)],
    with: { goals: { with: { activities: { with: { evidence: true, course: true } }, competency: true } } },
  });
  const active = idps.filter((i) => i.status === "ACTIVE");
  const goals = active.flatMap((i) => i.goals);
  const acts = goals.flatMap((g) => g.activities);
  const done = acts.filter((a) => a.status === "COMPLETED").length;
  const progress = acts.length ? Math.round(acts.reduce((a, x) => a + x.progress, 0) / acts.length) : 0;
  const goalProgress = (g: (typeof goals)[number]) =>
    g.activities.length ? Math.round(g.activities.reduce((a, x) => a + x.progress, 0) / g.activities.length) : 0;
  return { idps, active, goals, acts, done, progress, goalProgress };
}

export async function myEnrollments(userId: string) {
  return db.query.enrollments.findMany({
    where: eq(schema.enrollments.userId, userId),
    with: { course: { with: { lessons: true } } },
    orderBy: [desc(schema.enrollments.createdAt)],
  });
}

export async function missionsFor(userId: string) {
  const list = await db.query.missions.findMany({ where: eq(schema.missions.active, true) });
  const keys = [...new Set(list.map((m) => periodKey(m.period)))];
  const prog = list.length
    ? await db.query.missionProgress.findMany({
        where: and(eq(schema.missionProgress.userId, userId), inArray(schema.missionProgress.periodKey, keys)),
      })
    : [];
  return list.map((m) => {
    const p = prog.find((x) => x.missionId === m.id && x.periodKey === periodKey(m.period));
    return { ...m, progress: p?.progress ?? 0, completed: Boolean(p?.completedAt) };
  });
}

export async function leaderboard(opts: { since?: Date; department?: string; limit?: number } = {}) {
  const conds = [sql`${schema.pointTransactions.amount} > 0`, sql`${schema.pointTransactions.sourceType} not in ('ADJUST','REFUND')`];
  if (opts.since) conds.push(sql`${schema.pointTransactions.createdAt} >= ${opts.since}`);
  if (opts.department) conds.push(eq(schema.users.department, opts.department));
  const rows = await db
    .select({
      userId: schema.users.id, firstName: schema.users.firstName, lastName: schema.users.lastName, position: schema.users.position,
      department: schema.users.department, points: sql<number>`sum(${schema.pointTransactions.amount})`,
      courses: sql<number>`count(distinct case when ${schema.pointTransactions.sourceType}='COURSE' then ${schema.pointTransactions.sourceId} end)`,
    })
    .from(schema.pointTransactions)
    .innerJoin(schema.users, eq(schema.users.id, schema.pointTransactions.userId))
    .where(and(...conds, eq(schema.users.active, true)))
    .groupBy(schema.users.id)
    .orderBy(desc(sql`sum(${schema.pointTransactions.amount})`))
    .limit(opts.limit ?? 50);
  return rows.map((r, i) => ({ ...r, rank: i + 1, points: Number(r.points), courses: Number(r.courses) }));
}
