import "server-only";
import { and, desc, eq, inArray } from "drizzle-orm";
import { db, schema } from "@/db";
import type { CurrentUser } from "./session";
import { teamOf, activeCycle } from "./services/assessment";

/** Team in scope for the viewer: whole reporting line for managers, everyone for admins. */
export async function teamScope(me: CurrentUser) {
  if (me.role === "ADMIN") return db.query.users.findMany({ where: and(eq(schema.users.active, true), inArray(schema.users.role, ["EMPLOYEE", "MANAGER"])) });
  return teamOf(me.id, true);
}

/** Everything the team pages need in one go. */
export async function teamData(me: CurrentUser) {
  const members = await teamScope(me);
  const memberIds = members.map((m) => m.id);
  const ids = memberIds.length ? memberIds : ["00000000-none"];
  const cycle = await activeCycle();
  const current = cycle ? await db.query.assessments.findMany({ where: and(eq(schema.assessments.cycleId, cycle.id), inArray(schema.assessments.employeeId, ids)) }) : [];
  const completed = await db.query.assessments.findMany({
    where: and(inArray(schema.assessments.employeeId, ids), eq(schema.assessments.status, "COMPLETED")),
    with: { scores: { with: { competency: true } }, cycle: true }, orderBy: [desc(schema.assessments.managerSubmittedAt)],
  });
  const latest = new Map<string, (typeof completed)[number]>();
  for (const a of completed) if (!latest.has(a.employeeId)) latest.set(a.employeeId, a);
  const enrollments = await db.query.enrollments.findMany({ where: inArray(schema.enrollments.userId, ids), with: { course: true } });
  const idps = await db.query.idps.findMany({
    where: and(inArray(schema.idps.userId, ids), eq(schema.idps.status, "ACTIVE")),
    with: { goals: { with: { activities: { with: { evidence: true } }, competency: true } } },
  });
  return { members, ids: memberIds, cycle, current, latest, enrollments, idps };
}

export function idpProgress(idps: Awaited<ReturnType<typeof teamData>>["idps"], userId: string) {
  const acts = idps.filter((i) => i.userId === userId).flatMap((i) => i.goals.flatMap((g) => g.activities));
  return { acts, pct: acts.length ? Math.round(acts.reduce((a, x) => a + x.progress, 0) / acts.length) : 0 };
}
