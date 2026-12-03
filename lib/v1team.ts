import "server-only";
import { eq } from "drizzle-orm";
import { db, schema } from "@/db";
import type { CurrentUser } from "./session";
import { teamData, idpProgress } from "./team";
import { levelLabel } from "./constants";

/**
 * Shapes the team data for the original (v1 nested) manager pages.
 * "Teams" are the groups inside the viewer's scope: departments when the scope spans several,
 * otherwise job levels (a manager's single team is split by level so comparisons stay meaningful).
 */

const COLORS = ["blue", "green", "purple", "yellow", "red", "orange"];
const pct = (a: number, b: number) => (b ? Math.round((a / b) * 100) : 0);
const fmt = (d: Date | null | undefined) => (d ? d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }) : "");

export type V1TeamRow = { name: string; initial: string; color: string; completion: number; completedOf: string; score: string; scoreValue: number; gap: number; learning: number; learningOf: string; members: number };
export type V1IdpRow = { id: string; name: string; role: string; status: "In Progress" | "Completed" | "Not Started"; areas: string[]; gap: number; progress: number; milestone: string; due: string; updated: string };
export type V1LearnerRow = { id: string; name: string; role: string; team: string; progress: number; courses: number; next: string; due: string; status: "On Track" | "At Risk" | "Behind" | "Not Started" };
export type V1Member = {
  id: string; code: string; name: string; email: string; role: string; department: string; team: string; level: string; manager: string;
  learningProgress: number; learningStatus: V1LearnerRow["status"]; nextCourse: string;
  idpStatus: V1IdpRow["status"]; idpProgress: number; idpAreas: string[]; idpMilestone: string;
  assessmentStatus: string; assessmentId: string | null; finalScore: number | null; gaps: number;
};
export type V1CompetencyArea = { name: string; values: (number | null)[]; average: number; level: "Strong" | "Medium" | "Gap"; distribution: [number, number, number] };

export async function v1TeamData(me: CurrentUser) {
  const d = await teamData(me);
  const users = await db.query.users.findMany({ columns: { id: true, firstName: true, lastName: true } });
  const nameOf = (id: string | null) => {
    const u = users.find((x) => x.id === id);
    return u ? `${u.firstName} ${u.lastName}` : "—";
  };
  const comps = await db.query.competencies.findMany({ where: eq(schema.competencies.active, true), orderBy: (c, { asc }) => [asc(c.order)] });
  const now = new Date();

  const departments = new Set(d.members.map((m) => m.department ?? "—"));
  const groupOf = (m: (typeof d.members)[number]) => (departments.size > 1 ? m.department ?? "—" : levelLabel(m.level));
  const groupNames = [...new Set(d.members.map(groupOf))];

  // ---------- per-member ----------
  const members: V1Member[] = d.members.map((m) => {
    const ens = d.enrollments.filter((e) => e.userId === m.id);
    const active = ens.filter((e) => e.status !== "COMPLETED");
    const progress = ens.length ? Math.round(ens.reduce((a, e) => a + e.progress, 0) / ens.length) : 0;
    const overdue = active.some((e) => e.dueDate && e.dueDate < now);
    const locked = ens.some((e) => e.status === "LOCKED");
    const learningStatus: V1LearnerRow["status"] = !ens.length ? "Not Started" : locked || overdue ? "Behind" : progress < 30 && active.length ? "At Risk" : "On Track";
    const next = active.sort((a, b) => +(a.dueDate ?? now) - +(b.dueDate ?? now))[0];
    const idps = d.idps.filter((i) => i.userId === m.id);
    const goals = idps.flatMap((i) => i.goals);
    const ip = idpProgress(d.idps, m.id);
    const openGoal = goals.filter((g) => g.status !== "COMPLETED").sort((a, b) => +a.dueDate - +b.dueDate)[0];
    const a = d.current.find((x) => x.employeeId === m.id);
    const last = d.latest.get(m.id);
    return {
      id: m.id, code: m.employeeCode, name: `${m.firstName} ${m.lastName}`, email: m.email, role: m.position, department: m.department ?? "—",
      team: groupOf(m), level: levelLabel(m.level), manager: nameOf(m.managerId),
      learningProgress: progress, learningStatus, nextCourse: next?.course.title ?? "—",
      idpStatus: !goals.length ? "Not Started" : goals.every((g) => g.status === "COMPLETED") ? "Completed" : "In Progress",
      idpProgress: ip.pct,
      idpAreas: [...new Set(goals.map((g) => g.competency?.nameEn).filter(Boolean) as string[])].slice(0, 3),
      idpMilestone: openGoal?.title ?? "",
      assessmentStatus: a?.status ?? "—", assessmentId: a?.id ?? null,
      finalScore: last?.finalScore ?? null,
      gaps: last?.scores.filter((s) => (s.gap ?? 0) < 0).length ?? 0,
    };
  });

  const idpRows: V1IdpRow[] = d.members.map((m, i) => {
    const mm = members[i];
    const goals = d.idps.filter((x) => x.userId === m.id).flatMap((x) => x.goals);
    const last = d.latest.get(m.id);
    const scored = last?.scores.filter((s) => s.managerScore !== null) ?? [];
    const gapPct = scored.length ? pct(scored.filter((s) => (s.gap ?? 0) < 0).length, scored.length) : 0;
    const openGoal = goals.filter((g) => g.status !== "COMPLETED").sort((a, b) => +a.dueDate - +b.dueDate)[0];
    const lastEvidence = goals.flatMap((g) => g.activities.flatMap((a) => a.evidence)).sort((a, b) => +b.createdAt - +a.createdAt)[0];
    return {
      id: m.id, name: mm.name, role: mm.role, status: mm.idpStatus, areas: mm.idpAreas, gap: gapPct, progress: mm.idpProgress,
      milestone: openGoal?.title ?? "", due: fmt(openGoal?.dueDate), updated: lastEvidence ? fmt(lastEvidence.createdAt) : "—",
    };
  });

  const learners: V1LearnerRow[] = d.members.map((m, i) => {
    const mm = members[i];
    const ens = d.enrollments.filter((e) => e.userId === m.id && e.status !== "COMPLETED");
    const next = ens.sort((a, b) => +(a.dueDate ?? now) - +(b.dueDate ?? now))[0];
    return { id: m.id, name: mm.name, role: mm.role, team: mm.team, progress: mm.learningProgress, courses: ens.length, next: next?.course.title ?? "—", due: next?.dueDate ? fmt(next.dueDate) : "—", status: mm.learningStatus };
  });

  // ---------- per-team ----------
  const teams: V1TeamRow[] = groupNames.map((g, i) => {
    const ms = d.members.filter((m) => groupOf(m) === g);
    const ids = new Set(ms.map((m) => m.id));
    const cur = d.current.filter((a) => ids.has(a.employeeId));
    const done = cur.filter((a) => a.status === "COMPLETED").length;
    const finals = ms.map((m) => d.latest.get(m.id)?.finalScore).filter((x): x is number => x != null);
    const avg = finals.length ? finals.reduce((a, x) => a + x, 0) / finals.length : 0;
    const scores = ms.flatMap((m) => d.latest.get(m.id)?.scores.filter((s) => s.managerScore !== null) ?? []);
    const ens = d.enrollments.filter((e) => ids.has(e.userId));
    const ensDone = ens.filter((e) => e.status === "COMPLETED").length;
    return {
      name: g, initial: g[0]?.toUpperCase() ?? "T", color: COLORS[i % COLORS.length], members: ms.length,
      completion: pct(done, cur.length), completedOf: `${done} / ${cur.length}`,
      score: finals.length ? `${avg.toFixed(1)} / 4` : "– / 4", scoreValue: avg,
      gap: pct(scores.filter((s) => (s.gap ?? 0) < 0).length, scores.length),
      learning: ens.length ? Math.round(ens.reduce((a, e) => a + e.progress, 0) / ens.length) : 0,
      learningOf: `${ensDone} / ${ens.length}`,
    };
  });

  // ---------- competency areas (avg score as % of 4, per team) ----------
  const latestScores = d.members.flatMap((m) => (d.latest.get(m.id)?.scores ?? []).filter((s) => s.managerScore !== null).map((s) => ({ s, team: groupOf(m) })));
  const competencyAreas: V1CompetencyArea[] = comps
    .map((c) => {
      const cells = latestScores.filter((x) => x.s.competencyId === c.id);
      if (!cells.length) return null;
      const values = groupNames.map((g) => {
        const t = cells.filter((x) => x.team === g);
        return t.length ? Math.round((t.reduce((a, x) => a + (x.s.managerScore ?? 0), 0) / t.length / 4) * 100) : null;
      });
      const average = Math.round((cells.reduce((a, x) => a + (x.s.managerScore ?? 0), 0) / cells.length / 4) * 100);
      const meet = cells.filter((x) => (x.s.gap ?? 0) >= 0).length;
      const small = cells.filter((x) => (x.s.gap ?? 0) === -1).length;
      const big = cells.length - meet - small;
      return {
        name: c.nameEn, values, average,
        level: average >= 70 ? "Strong" : average >= 40 ? "Medium" : "Gap",
        distribution: [pct(meet, cells.length), pct(small, cells.length), pct(big, cells.length)],
      } as V1CompetencyArea;
    })
    .filter((x): x is V1CompetencyArea => !!x);

  // ---------- gap buckets ----------
  const allGaps = latestScores.map((x) => x.s.gap ?? 0);
  const gapBuckets = {
    high: allGaps.filter((g) => g <= -2).length,
    medium: allGaps.filter((g) => g === -1).length,
    meets: allGaps.filter((g) => g === 0).length,
    above: allGaps.filter((g) => g > 0).length,
    total: allGaps.length,
  };

  // ---------- statuses / actions ----------
  const c = (s: string[]) => d.current.filter((a) => s.includes(a.status)).length;
  const managerDue = d.cycle?.managerDueDate;
  const selfDue = d.cycle?.selfDueDate;
  const status = {
    completed: c(["COMPLETED"]),
    pending: c(["SELF_SUBMITTED", "MANAGER_IN_PROGRESS"]),
    overdue: selfDue && selfDue < now ? c(["NOT_STARTED", "SELF_IN_PROGRESS"]) : 0,
    notStarted: c(["NOT_STARTED"]),
    inSelf: c(["SELF_IN_PROGRESS"]),
    total: d.current.length,
  };
  const pendingEvidence = d.idps.flatMap((i) => i.goals.flatMap((g) => g.activities.flatMap((a) => a.evidence.filter((e) => e.status === "PENDING")))).length;
  const overdueIdp = new Set(d.idps.flatMap((i) => i.goals.filter((g) => g.status !== "COMPLETED" && g.dueDate < now).map(() => i.userId))).size;

  const best = [...teams].filter((t) => t.scoreValue > 0).sort((a, b) => b.scoreValue - a.scoreValue)[0];
  const weakest = [...competencyAreas].sort((a, b) => a.average - b.average)[0];
  const strongest = [...competencyAreas].sort((a, b) => b.average - a.average)[0];

  const attention = members
    .filter((m) => m.learningStatus === "At Risk" || m.learningStatus === "Behind" || m.idpStatus === "Not Started" || m.gaps >= 3)
    .slice(0, 6);

  const allFinals = d.members.map((m) => d.latest.get(m.id)?.finalScore).filter((x): x is number => x != null);
  const teamAvg = allFinals.length ? allFinals.reduce((a, x) => a + x, 0) / allFinals.length : 0;
  const learningAvg = d.enrollments.length ? Math.round(d.enrollments.reduce((a, e) => a + e.progress, 0) / d.enrollments.length) : 0;

  return {
    cycleName: d.cycle?.name ?? null,
    managerDue: managerDue ? managerDue.toISOString() : null,
    selfDue: selfDue ? selfDue.toISOString() : null,
    groupLabel: departments.size > 1 ? "department" : "level",
    teamNames: groupNames,
    teams, members, idpRows, learners, competencyAreas, gapBuckets, status,
    pendingEvidence, overdueIdp,
    totals: {
      members: d.members.length,
      completion: pct(status.completed, status.total),
      avgScore: teamAvg,
      gapRatio: pct(allGaps.filter((g) => g < 0).length, allGaps.length),
      learningAvg,
      completedCourses: d.enrollments.filter((e) => e.status === "COMPLETED").length,
      pendingPostTests: d.enrollments.filter((e) => e.status === "IN_PROGRESS" && e.progress >= 100).length,
      certificates: (await db.query.certificates.findMany()).filter((x) => d.ids.includes(x.userId)).length,
    },
    insights: {
      bestTeam: best ? { name: best.name, score: best.score } : null,
      weakest: weakest ? { name: weakest.name, average: weakest.average } : null,
      strongest: strongest ? { name: strongest.name, average: strongest.average } : null,
    },
    attention,
  };
}

export type V1TeamData = Awaited<ReturnType<typeof v1TeamData>>;
