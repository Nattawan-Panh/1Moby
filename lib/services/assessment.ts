import { and, desc, eq, inArray, isNull, or } from "drizzle-orm";
import { db, schema } from "@/db";
import type { JobLevel, CompetencyGroup } from "@/db/schema";

type Comp = typeof schema.competencies.$inferSelect;

/** Competencies that apply to a user: all Core, Managerial with an expected level for the user's level, Functional of the user's track. */
export async function applicableCompetencies(user: { level: JobLevel; functionalTrackId: string | null }) {
  const comps = await db.query.competencies.findMany({
    where: eq(schema.competencies.active, true),
    with: { expected: true },
    orderBy: (c, { asc }) => [asc(c.order)],
  });
  return comps
    .filter((c) => {
      if (c.group === "CORE") return true;
      if (c.group === "MANAGERIAL") return c.expected.some((e) => e.level === user.level);
      return c.trackId !== null && c.trackId === user.functionalTrackId;
    })
    .map((c) => ({ ...c, expectedValue: c.expected.find((e) => e.level === user.level)?.expected ?? 3 }));
}

/** Creates the assessment for a user in a cycle (with expected-level snapshot and default KPI rows) if missing. */
export async function ensureAssessment(cycleId: string, userId: string) {
  const existing = await db.query.assessments.findFirst({
    where: and(eq(schema.assessments.cycleId, cycleId), eq(schema.assessments.employeeId, userId)),
  });
  if (existing) return existing;
  const user = await db.query.users.findFirst({ where: eq(schema.users.id, userId) });
  if (!user) throw new Error("User not found");
  const [a] = await db.insert(schema.assessments).values({
    cycleId, employeeId: userId, managerId: user.managerId, levelSnapshot: user.level,
  }).returning();
  const comps = await applicableCompetencies(user);
  if (comps.length) {
    await db.insert(schema.assessmentScores).values(comps.map((c) => ({ assessmentId: a.id, competencyId: c.id, expected: c.expectedValue })));
  }
  const kpiTemplates = (await db.query.systemSettings.findFirst({ where: eq(schema.systemSettings.key, "kpi.defaultItems") }))?.value as
    | { title: string; target: string; weight: number }[] | undefined;
  if (kpiTemplates?.length) {
    await db.insert(schema.kpiItems).values(kpiTemplates.map((k) => ({ assessmentId: a.id, ...k })));
  }
  return a;
}

export async function weightsFor(level: JobLevel) {
  const w = await db.query.weightSettings.findFirst({ where: eq(schema.weightSettings.level, level) });
  return w ?? { level, kpiWeight: 50, competencyWeight: 50, coreWeight: 40, managerialWeight: 30, functionalWeight: 30 };
}

/** Group averages, weighted competency score, weighted KPI score and the final score. */
export function computeScores(
  scores: { group: CompetencyGroup; score: number | null }[],
  kpis: { weight: number; score: number | null }[],
  w: { kpiWeight: number; competencyWeight: number; coreWeight: number; managerialWeight: number; functionalWeight: number },
) {
  const groupAvg = (g: CompetencyGroup) => {
    const v = scores.filter((s) => s.group === g && s.score !== null).map((s) => s.score as number);
    return v.length ? v.reduce((a, b) => a + b, 0) / v.length : null;
  };
  const groups = { CORE: groupAvg("CORE"), MANAGERIAL: groupAvg("MANAGERIAL"), FUNCTIONAL: groupAvg("FUNCTIONAL") };
  const parts: [number | null, number][] = [
    [groups.CORE, w.coreWeight], [groups.MANAGERIAL, w.managerialWeight], [groups.FUNCTIONAL, w.functionalWeight],
  ];
  const used = parts.filter(([v]) => v !== null);
  const totalW = used.reduce((a, [, wt]) => a + wt, 0);
  const competency = totalW ? used.reduce((a, [v, wt]) => a + (v as number) * wt, 0) / totalW : null;
  const kpiUsed = kpis.filter((k) => k.score !== null);
  const kpiW = kpiUsed.reduce((a, k) => a + k.weight, 0);
  const kpi = kpiW ? kpiUsed.reduce((a, k) => a + (k.score as number) * k.weight, 0) / kpiW : null;
  let final: number | null = null;
  if (competency !== null && kpi !== null) final = (competency * w.competencyWeight + kpi * w.kpiWeight) / (w.competencyWeight + w.kpiWeight);
  else final = competency ?? kpi;
  const r = (n: number | null) => (n === null ? null : Math.round(n * 100) / 100);
  return { groups: { CORE: r(groups.CORE), MANAGERIAL: r(groups.MANAGERIAL), FUNCTIONAL: r(groups.FUNCTIONAL) }, competency: r(competency), kpi: r(kpi), final: r(final) };
}

/** Recomputes gaps and the stored scores of an assessment (manager score drives the gap; falls back to self while pending). */
export async function recomputeAssessment(assessmentId: string) {
  const a = await db.query.assessments.findFirst({
    where: eq(schema.assessments.id, assessmentId),
    with: { scores: { with: { competency: true } }, kpis: true },
  });
  if (!a) return null;
  for (const s of a.scores) {
    const gap = s.managerScore !== null ? s.managerScore - s.expected : null;
    if (gap !== s.gap) await db.update(schema.assessmentScores).set({ gap }).where(eq(schema.assessmentScores.id, s.id));
  }
  const useManager = a.status === "COMPLETED";
  const w = await weightsFor(a.levelSnapshot);
  const res = computeScores(
    a.scores.map((s) => ({ group: s.competency.group, score: useManager ? s.managerScore : s.selfScore })),
    a.kpis.map((k) => ({ weight: k.weight, score: useManager ? k.managerScore : k.selfScore })),
    w,
  );
  await db.update(schema.assessments).set({ competencyScore: res.competency, kpiScore: res.kpi, finalScore: res.final }).where(eq(schema.assessments.id, a.id));
  return res;
}

/** Latest completed assessment for a user (used for profile / gap / IDP). */
export async function latestResult(userId: string) {
  return db.query.assessments.findFirst({
    where: and(eq(schema.assessments.employeeId, userId), eq(schema.assessments.status, "COMPLETED")),
    orderBy: [desc(schema.assessments.managerSubmittedAt)],
    with: { cycle: true, scores: { with: { competency: true } }, kpis: true },
  });
}

export async function activeCycle() {
  return db.query.cycles.findFirst({ where: eq(schema.cycles.status, "ACTIVE"), orderBy: [desc(schema.cycles.startDate)] });
}

/** Users the given manager may evaluate: direct reports (and the reports of direct reports when they have no lead in the system). */
export async function teamOf(managerId: string, deep = false) {
  const direct = await db.query.users.findMany({ where: and(eq(schema.users.managerId, managerId), eq(schema.users.active, true)) });
  if (!deep) return direct;
  const all = [...direct];
  let frontier = direct.map((u) => u.id);
  while (frontier.length) {
    const next = await db.query.users.findMany({ where: and(inArray(schema.users.managerId, frontier), eq(schema.users.active, true)) });
    all.push(...next);
    frontier = next.map((u) => u.id);
  }
  return all;
}

export type CompWithExpected = Comp & { expectedValue: number };
export { isNull, or };
