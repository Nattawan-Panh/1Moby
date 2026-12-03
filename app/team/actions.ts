"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { and, eq } from "drizzle-orm";
import { db, schema } from "@/db";
import { canView, requireRole } from "@/lib/session";
import { recomputeAssessment, activeCycle } from "@/lib/services/assessment";
import { notify } from "@/lib/services/notify";
import { checkBadges } from "@/lib/services/gamification";
import { generateIdpFromGaps, refreshGoal } from "@/lib/services/recommend";
import { onGoalClosed } from "@/lib/services/lms";
import { logActivity, audit } from "@/lib/services/log";

const back = (path: string, msg: string, kind: "ok" | "err" = "ok"): never =>
  redirect(`${path}${path.includes("?") ? "&" : "?"}${kind}=${encodeURIComponent(msg)}`);

async function guard(targetUserId: string) {
  const me = await requireRole("MANAGER", "ADMIN");
  if (me.id === targetUserId || !(await canView(me, targetUserId))) back("/team/dashboard", "Not allowed", "err");
  return me;
}

export async function saveManagerEvaluation(fd: FormData) {
  const id = String(fd.get("assessmentId"));
  const a = await db.query.assessments.findFirst({ where: eq(schema.assessments.id, id), with: { scores: true, kpis: true, cycle: true, employee: true } });
  if (!a) back("/team/assessment", "Not found", "err");
  const me = await guard(a!.employeeId);
  const path = `/team/assessment/${id}`;
  if (a!.status === "COMPLETED") back(path, "Already completed", "err");
  if (!["SELF_SUBMITTED", "MANAGER_IN_PROGRESS"].includes(a!.status) && me.role !== "ADMIN") back(path, "พนักงานยังไม่ส่งแบบประเมินตนเอง / Employee has not submitted yet", "err");
  for (const s of a!.scores) {
    if (!fd.has(`m_${s.id}`) && !fd.has(`mc_${s.id}`)) continue;
    const v = Number(fd.get(`m_${s.id}`));
    await db.update(schema.assessmentScores).set({ managerScore: v >= 1 && v <= 4 ? v : null, managerComment: String(fd.get(`mc_${s.id}`) ?? "") || null })
      .where(eq(schema.assessmentScores.id, s.id));
  }
  for (const k of a!.kpis) {
    if (!fd.has(`mk_${k.id}`)) continue;
    const v = Number(fd.get(`mk_${k.id}`));
    await db.update(schema.kpiItems).set({ managerScore: v >= 1 && v <= 4 ? v : null }).where(eq(schema.kpiItems.id, k.id));
  }
  await db.update(schema.assessments).set({ managerComment: String(fd.get("managerComment") ?? "") || null, status: "MANAGER_IN_PROGRESS", managerId: a!.managerId ?? me.id })
    .where(eq(schema.assessments.id, id));
  if (fd.get("intent") === "submit") {
    const fresh = await db.query.assessments.findFirst({ where: eq(schema.assessments.id, id), with: { scores: true, kpis: true } });
    const missing = fresh!.scores.filter((s) => s.managerScore === null).length + fresh!.kpis.filter((k) => k.managerScore === null).length;
    if (missing) back(path, `กรุณาให้คะแนนให้ครบ (${missing}) / Please rate all items`, "err");
    await db.update(schema.assessments).set({ status: "COMPLETED", managerSubmittedAt: new Date() }).where(eq(schema.assessments.id, id));
    await recomputeAssessment(id);
    await notify(a!.employeeId, "ASSESSMENT_COMPLETED", { cycle: a!.cycle.name }, `/me/assessment/${id}`);
    await generateIdpFromGaps(a!.employeeId, me.id);
    await checkBadges(a!.employeeId);
    await logActivity(me.id, "ASSESSMENT", "MANAGER_SUBMIT", `${a!.employee.firstName} ${a!.employee.lastName}`);
    await audit(me.id, "assessments", id, "APPROVE", { status: a!.status }, { status: "COMPLETED" });
    revalidatePath("/team", "layout");
    back("/team/assessment", "ส่งผลประเมินแล้ว ระบบสร้าง Gap Analysis และ IDP แนะนำให้พนักงาน / Evaluation submitted");
  }
  back(path, "บันทึกแล้ว / Saved");
}

export async function updateKpis(fd: FormData) {
  const id = String(fd.get("assessmentId"));
  const a = await db.query.assessments.findFirst({ where: eq(schema.assessments.id, id), with: { kpis: true } });
  if (!a) back("/team/assessment", "Not found", "err");
  const me = await guard(a!.employeeId);
  for (const k of a!.kpis) {
    if (fd.get(`del_${k.id}`) === "1") { await db.delete(schema.kpiItems).where(eq(schema.kpiItems.id, k.id)); continue; }
    await db.update(schema.kpiItems).set({ title: String(fd.get(`t_${k.id}`) || k.title), target: String(fd.get(`g_${k.id}`) || k.target), weight: Number(fd.get(`w_${k.id}`)) || k.weight })
      .where(eq(schema.kpiItems.id, k.id));
  }
  if (String(fd.get("newTitle") || "").trim()) {
    await db.insert(schema.kpiItems).values({ assessmentId: id, title: String(fd.get("newTitle")), target: String(fd.get("newTarget") || "-"), weight: Number(fd.get("newWeight")) || 10 });
  }
  await audit(me.id, "kpi_items", id, "UPDATE");
  back(`/team/assessment/${id}`, "อัปเดต KPI แล้ว / KPIs updated");
}

export async function remindMember(fd: FormData) {
  const userId = String(fd.get("userId"));
  await guard(userId);
  const cycle = await activeCycle();
  if (cycle) await notify(userId, "ASSESSMENT_REMINDER", { cycle: cycle.name, days: Math.max(0, Math.ceil((cycle.selfDueDate.getTime() - Date.now()) / 86400000)), due: cycle.selfDueDate.toLocaleDateString("th-TH") }, "/me/assessment");
  back(String(fd.get("return") || "/team/assessment"), "ส่งการแจ้งเตือนแล้ว / Reminder sent");
}

export async function setTeamGoal(fd: FormData) {
  const userId = String(fd.get("userId"));
  const me = await guard(userId);
  const start = new Date(String(fd.get("startDate")));
  const due = new Date(String(fd.get("dueDate")));
  if (!(due > start)) back(`/team/idp/${userId}`, "วันสิ้นสุดต้องหลังวันเริ่ม / Due date must be after start", "err");
  let idp = await db.query.idps.findFirst({ where: and(eq(schema.idps.userId, userId), eq(schema.idps.status, "ACTIVE")) });
  if (!idp) [idp] = await db.insert(schema.idps).values({ userId, title: `IDP ${start.getFullYear()}`, startDate: start, endDate: due }).returning();
  const competencyId = String(fd.get("competencyId") || "") || null;
  const comp = competencyId ? await db.query.competencies.findFirst({ where: eq(schema.competencies.id, competencyId) }) : null;
  const cur = Number(fd.get("currentLevel")) || null, target = Number(fd.get("targetLevel")) || null;
  const title = String(fd.get("title") || "") || `Improve ${comp?.nameEn ?? "skill"} from level ${cur ?? "?"} to ${target ?? "?"}`;
  const [g] = await db.insert(schema.idpGoals).values({ idpId: idp!.id, competencyId, title, description: String(fd.get("description") || "") || null, currentLevel: cur, targetLevel: target, startDate: start, dueDate: due, createdById: me.id }).returning();
  const courseId = String(fd.get("courseId") || "") || null;
  if (courseId) {
    const c = await db.query.courses.findFirst({ where: eq(schema.courses.id, courseId) });
    await db.insert(schema.idpActivities).values({ goalId: g.id, type: "ONLINE_COURSE", title: c?.title ?? "Course", courseId, dueDate: due });
  }
  if (fd.get("coaching") === "1") await db.insert(schema.idpActivities).values({ goalId: g.id, type: "COACHING", title: `Coaching with manager: ${comp?.nameEn ?? title}`, dueDate: due });
  await notify(userId, "IDP_GOAL_SET", { goal: title, due: due.toLocaleDateString("th-TH") }, `/me/idp/${g.id}`);
  await logActivity(me.id, "IDP", "MANAGER_SET_GOAL", title);
  back(`/team/idp/${userId}`, "กำหนดเป้าหมายแล้ว / Goal set");
}

export async function reviewEvidence(fd: FormData) {
  const ev = await db.query.evidence.findFirst({ where: eq(schema.evidence.id, String(fd.get("evidenceId"))), with: { activity: { with: { goal: { with: { idp: true } } } } } });
  if (!ev) back("/team/idp", "Not found", "err");
  const ownerId = ev!.activity.goal.idp.userId;
  const me = await guard(ownerId);
  const approve = fd.get("decision") === "approve";
  await db.update(schema.evidence).set({ status: approve ? "APPROVED" : "REJECTED", reviewerId: me.id, reviewNote: String(fd.get("note") || "") || null, reviewedAt: new Date() })
    .where(eq(schema.evidence.id, ev!.id));
  if (approve && !ev!.activity.courseId) {
    await db.update(schema.idpActivities).set({ progress: 100, status: "COMPLETED" }).where(eq(schema.idpActivities.id, ev!.activityId));
    const r = await refreshGoal(ev!.activity.goalId);
    if (r?.justClosed) await onGoalClosed(ownerId, ev!.activity.goalId);
  }
  await notify(ownerId, "EVIDENCE_REVIEWED", { status: approve ? "อนุมัติ" : "ส่งกลับแก้ไข", activity: ev!.activity.title }, `/me/idp/${ev!.activity.goalId}`);
  await audit(me.id, "evidence", ev!.id, approve ? "APPROVE" : "REJECT");
  back(String(fd.get("return") || `/team/idp/${ownerId}`), approve ? "อนุมัติหลักฐานแล้ว / Evidence approved" : "ส่งกลับแล้ว / Evidence returned");
}

export async function unlockCourse(fd: FormData) {
  const e = await db.query.enrollments.findFirst({ where: eq(schema.enrollments.id, String(fd.get("enrollmentId"))), with: { course: true } });
  if (!e) back("/team/learning", "Not found", "err");
  const me = await guard(e!.userId);
  await db.update(schema.enrollments).set({ status: "IN_PROGRESS", posttestAttempts: 0, lockedAt: null }).where(eq(schema.enrollments.id, e!.id));
  await notify(e!.userId, "COURSE_UNLOCKED", { course: e!.course.title }, `/me/learning/course/${e!.courseId}`);
  await audit(me.id, "enrollments", e!.id, "UPDATE", { status: "LOCKED" }, { status: "IN_PROGRESS" });
  back(String(fd.get("return") || "/team/learning"), "ปลดล็อกแล้ว / Unlocked");
}
