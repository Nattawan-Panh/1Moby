import { and, eq, inArray } from "drizzle-orm";
import { db, schema } from "@/db";
import { latestResult } from "./assessment";
import { notify } from "./notify";

export type Recommendation = {
  competencyId: string;
  competency: string;
  group: string;
  current: number;
  expected: number;
  gap: number;
  courses: { id: string; code: string; title: string; durationMin: number }[];
};

/**
 * "AI" recommendation engine (rule based, explainable):
 * 1. take the latest completed assessment
 * 2. keep competencies where Manager score < Expected (negative gap), biggest gap first
 * 3. match published courses mapped to that competency, skipping courses already completed
 */
export async function recommendForUser(userId: string): Promise<Recommendation[]> {
  const result = await latestResult(userId);
  if (!result) return [];
  const gaps = result.scores
    .filter((s) => s.gap !== null && (s.gap as number) < 0)
    .sort((a, b) => (a.gap as number) - (b.gap as number));
  if (!gaps.length) return [];
  const mappings = await db
    .select({ competencyId: schema.courseCompetencies.competencyId, course: schema.courses })
    .from(schema.courseCompetencies)
    .innerJoin(schema.courses, eq(schema.courses.id, schema.courseCompetencies.courseId))
    .where(and(inArray(schema.courseCompetencies.competencyId, gaps.map((g) => g.competencyId)), eq(schema.courses.published, true)));
  const done = new Set(
    (await db.select({ c: schema.enrollments.courseId }).from(schema.enrollments)
      .where(and(eq(schema.enrollments.userId, userId), eq(schema.enrollments.status, "COMPLETED")))).map((r) => r.c),
  );
  return gaps.map((g) => ({
    competencyId: g.competencyId,
    competency: g.competency.nameEn,
    group: g.competency.group,
    current: g.managerScore as number,
    expected: g.expected,
    gap: g.gap as number,
    courses: mappings
      .filter((m) => m.competencyId === g.competencyId && !done.has(m.course.id))
      .map((m) => ({ id: m.course.id, code: m.course.code, title: m.course.title, durationMin: m.course.durationMin })),
  }));
}

/** Builds an AI-recommended IDP from the gap analysis (one goal per gap, course + practice activity). */
export async function generateIdpFromGaps(userId: string, actorId: string | null, opts: { months?: number; notifyUser?: boolean } = {}) {
  const recs = await recommendForUser(userId);
  if (!recs.length) return null;
  const start = new Date();
  const end = new Date();
  end.setMonth(end.getMonth() + (opts.months ?? 6));
  const [idp] = await db.insert(schema.idps).values({
    userId, title: `IDP ${start.getFullYear()} — AI Recommended`, startDate: start, endDate: end, status: "ACTIVE", aiGenerated: true,
  }).returning();
  for (const r of recs) {
    const [goal] = await db.insert(schema.idpGoals).values({
      idpId: idp.id, competencyId: r.competencyId,
      title: `Improve ${r.competency} from level ${r.current} to ${r.expected}`,
      description: `Gap ${r.gap} vs expected level ${r.expected}`,
      currentLevel: r.current, targetLevel: r.expected, startDate: start, dueDate: end, createdById: actorId,
    }).returning();
    const acts: (typeof schema.idpActivities.$inferInsert)[] = r.courses.slice(0, 2).map((c) => ({
      goalId: goal.id, type: "ONLINE_COURSE" as const, title: c.title, courseId: c.id, dueDate: end,
    }));
    acts.push({
      goalId: goal.id,
      type: r.group === "FUNCTIONAL" ? "OJT" : "COACHING",
      title: r.group === "FUNCTIONAL" ? `Apply ${r.competency} in a real project task` : `Coaching session with manager on ${r.competency}`,
      dueDate: end,
    });
    await db.insert(schema.idpActivities).values(acts);
  }
  if (opts.notifyUser !== false) await notify(userId, "IDP_CREATED", { count: recs.length }, "/me/idp");
  return idp;
}

/** Recalculates goal / activity status after a change (course completion, evidence approval, manual progress). */
export async function refreshGoal(goalId: string) {
  const acts = await db.query.idpActivities.findMany({ where: eq(schema.idpActivities.goalId, goalId) });
  const goal = await db.query.idpGoals.findFirst({ where: eq(schema.idpGoals.id, goalId) });
  if (!goal) return null;
  const avg = acts.length ? Math.round(acts.reduce((a, x) => a + x.progress, 0) / acts.length) : 0;
  const status = acts.length && acts.every((a) => a.status === "COMPLETED") ? "COMPLETED" : avg > 0 ? "IN_PROGRESS" : "NOT_STARTED";
  const justClosed = status === "COMPLETED" && goal.status !== "COMPLETED";
  await db.update(schema.idpGoals).set({ status, closedAt: justClosed ? new Date() : status === "COMPLETED" ? goal.closedAt : null })
    .where(eq(schema.idpGoals.id, goalId));
  return { status, progress: avg, justClosed };
}
