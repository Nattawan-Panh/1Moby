"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { and, eq, isNull, sql } from "drizzle-orm";
import { db, schema } from "@/db";
import { requireUser } from "@/lib/session";
import { recomputeAssessment } from "@/lib/services/assessment";
import { notify } from "@/lib/services/notify";
import { checkBadges, pointBalance, trackMission } from "@/lib/services/gamification";
import { completeLesson, enroll, submitTest, syncIdpActivities, onGoalClosed } from "@/lib/services/lms";
import { refreshGoal, generateIdpFromGaps } from "@/lib/services/recommend";
import { logActivity, audit } from "@/lib/services/log";

const back = (path: string, msg: string, kind: "ok" | "err" = "ok"): never =>
  redirect(`${path}${path.includes("?") ? "&" : "?"}${kind}=${encodeURIComponent(msg)}`);

// ---------- Assessment (self) ----------
export async function saveSelfAssessment(fd: FormData) {
  const user = await requireUser();
  const id = String(fd.get("assessmentId"));
  const submit = fd.get("intent") === "submit";
  const ret = fd.get("intent") === "draft" ? `/me/assessment/${id}?g=${fd.get("g") ?? ""}` : String(fd.get("return") || `/me/assessment/${id}`);
  const a = await db.query.assessments.findFirst({ where: eq(schema.assessments.id, id), with: { scores: true, kpis: true, cycle: true } });
  if (!a || a.employeeId !== user.id) back("/me/assessment", "Not allowed", "err");
  if (!["NOT_STARTED", "SELF_IN_PROGRESS"].includes(a!.status)) back(`/me/assessment/${id}`, "Already submitted", "err");
  if (a!.cycle.status !== "ACTIVE") back(`/me/assessment/${id}`, "Cycle is not active", "err");

  for (const s of a!.scores) {
    if (!fd.has(`score_${s.id}`) && !fd.has(`comment_${s.id}`)) continue;
    const v = Number(fd.get(`score_${s.id}`));
    const comment = String(fd.get(`comment_${s.id}`) ?? "") || null;
    await db.update(schema.assessmentScores).set({ selfScore: v >= 1 && v <= 4 ? v : null, selfComment: comment }).where(eq(schema.assessmentScores.id, s.id));
  }
  for (const k of a!.kpis) {
    if (!fd.has(`kpi_${k.id}`)) continue;
    const v = Number(fd.get(`kpi_${k.id}`));
    const actual = String(fd.get(`kpiactual_${k.id}`) ?? "") || null;
    await db.update(schema.kpiItems).set({ selfScore: v >= 1 && v <= 4 ? v : null, actual }).where(eq(schema.kpiItems.id, k.id));
  }
  if (submit) {
    const fresh = await db.query.assessments.findFirst({ where: eq(schema.assessments.id, id), with: { scores: true, kpis: true } });
    const missing = fresh!.scores.filter((s) => s.selfScore === null).length + fresh!.kpis.filter((k) => k.selfScore === null).length;
    if (missing) {
      await db.update(schema.assessments).set({ status: "SELF_IN_PROGRESS" }).where(eq(schema.assessments.id, id));
      back(`/me/assessment/${id}`, `กรุณาให้คะแนนให้ครบ (${missing} ข้อ) / Please rate all items`, "err");
    }
    await db.update(schema.assessments).set({ status: "SELF_SUBMITTED", selfSubmittedAt: new Date() }).where(eq(schema.assessments.id, id));
    await recomputeAssessment(id);
    if (a!.managerId) await notify(a!.managerId, "SELF_SUBMITTED", { employee: `${user.firstName} ${user.lastName}`, due: a!.cycle.managerDueDate.toLocaleDateString("th-TH") }, `/team/assessment/${id}`);
    await logActivity(user.id, "ASSESSMENT", "SELF_SUBMIT", a!.cycle.name);
    await checkBadges(user.id);
    revalidatePath("/me", "layout");
    back(`/me/assessment/${id}`, "ส่งแบบประเมินแล้ว / Self-assessment submitted");
  }
  await db.update(schema.assessments).set({ status: "SELF_IN_PROGRESS" }).where(eq(schema.assessments.id, id));
  revalidatePath(`/me/assessment/${id}`);
  back(ret, "บันทึกแล้ว / Saved");
}

// ---------- IDP ----------
async function ownGoal(userId: string, goalId: string) {
  const g = await db.query.idpGoals.findFirst({ where: eq(schema.idpGoals.id, goalId), with: { idp: true } });
  return g && g.idp.userId === userId ? g : null;
}

export async function createIdp(fd: FormData) {
  const user = await requireUser();
  const ai = fd.get("ai") === "1";
  if (ai) {
    const idp = await generateIdpFromGaps(user.id, user.id);
    if (!idp) back("/me/idp", "ไม่พบ Gap ที่ต้องพัฒนา / No gaps to develop", "err");
    back("/me/idp", "สร้าง IDP จาก Gap Analysis แล้ว / AI IDP created");
  }
  const start = new Date(String(fd.get("startDate")));
  const end = new Date(String(fd.get("endDate")));
  if (!(end > start)) back("/me/idp", "วันสิ้นสุดต้องหลังวันเริ่ม / End date must be after start", "err");
  await db.insert(schema.idps).values({ userId: user.id, title: String(fd.get("title") || `IDP ${start.getFullYear()}`), startDate: start, endDate: end });
  await logActivity(user.id, "IDP", "CREATE_IDP");
  back("/me/idp", "สร้าง IDP แล้ว / IDP created");
}

export async function addGoal(fd: FormData) {
  const user = await requireUser();
  const idpId = String(fd.get("idpId"));
  const idp = await db.query.idps.findFirst({ where: eq(schema.idps.id, idpId) });
  if (!idp || idp.userId !== user.id) back("/me/idp", "Not allowed", "err");
  const competencyId = String(fd.get("competencyId") || "") || null;
  const [g] = await db.insert(schema.idpGoals).values({
    idpId, competencyId, title: String(fd.get("title")), description: String(fd.get("description") || "") || null,
    currentLevel: Number(fd.get("currentLevel")) || null, targetLevel: Number(fd.get("targetLevel")) || null,
    startDate: new Date(String(fd.get("startDate") || idp!.startDate.toISOString())), dueDate: new Date(String(fd.get("dueDate") || idp!.endDate.toISOString())),
    createdById: user.id,
  }).returning();
  await logActivity(user.id, "IDP", "ADD_GOAL", g.title);
  back(`/me/idp/${g.id}`, "เพิ่มเป้าหมายแล้ว / Goal added");
}

export async function deleteGoal(fd: FormData) {
  const user = await requireUser();
  const g = await ownGoal(user.id, String(fd.get("goalId")));
  if (!g) back("/me/idp", "Not allowed", "err");
  await db.delete(schema.idpGoals).where(eq(schema.idpGoals.id, g!.id));
  await audit(user.id, "idp_goals", g!.id, "DELETE", g);
  back("/me/idp", "ลบเป้าหมายแล้ว / Goal deleted");
}

export async function saveActivity(fd: FormData) {
  const user = await requireUser();
  const goalId = String(fd.get("goalId"));
  const g = await ownGoal(user.id, goalId);
  if (!g) back("/me/idp", "Not allowed", "err");
  const id = String(fd.get("activityId") || "");
  const courseId = String(fd.get("courseId") || "") || null;
  const vals = {
    type: String(fd.get("type")) as (typeof schema.activityTypeEnum.enumValues)[number],
    title: String(fd.get("title") || ""), courseId, note: String(fd.get("note") || "") || null,
    dueDate: fd.get("dueDate") ? new Date(String(fd.get("dueDate"))) : g!.dueDate,
  };
  if (courseId && !vals.title) vals.title = (await db.query.courses.findFirst({ where: eq(schema.courses.id, courseId) }))?.title ?? "Course";
  if (id) await db.update(schema.idpActivities).set(vals).where(and(eq(schema.idpActivities.id, id), eq(schema.idpActivities.goalId, goalId)));
  else await db.insert(schema.idpActivities).values({ goalId, ...vals });
  if (courseId) { await enroll(user.id, courseId, "IDP"); await syncIdpActivities(user.id, courseId); }
  await refreshGoal(goalId);
  await trackMission(user.id, "IDP_UPDATE");
  back(`/me/idp/${goalId}`, "บันทึกกิจกรรมแล้ว / Activity saved");
}

export async function deleteActivity(fd: FormData) {
  const user = await requireUser();
  const goalId = String(fd.get("goalId"));
  if (!(await ownGoal(user.id, goalId))) back("/me/idp", "Not allowed", "err");
  await db.delete(schema.idpActivities).where(and(eq(schema.idpActivities.id, String(fd.get("activityId"))), eq(schema.idpActivities.goalId, goalId)));
  await refreshGoal(goalId);
  back(`/me/idp/${goalId}`, "ลบกิจกรรมแล้ว / Activity removed");
}

export async function updateActivityProgress(fd: FormData) {
  const user = await requireUser();
  const goalId = String(fd.get("goalId"));
  if (!(await ownGoal(user.id, goalId))) back("/me/idp", "Not allowed", "err");
  const act = await db.query.idpActivities.findFirst({ where: eq(schema.idpActivities.id, String(fd.get("activityId"))) });
  if (!act || act.courseId) back(`/me/idp/${goalId}`, "Course activities update automatically from LMS", "err");
  const progress = Math.max(0, Math.min(100, Number(fd.get("progress"))));
  await db.update(schema.idpActivities).set({ progress, status: progress >= 100 ? "COMPLETED" : progress > 0 ? "IN_PROGRESS" : "NOT_STARTED" })
    .where(eq(schema.idpActivities.id, act!.id));
  const r = await refreshGoal(goalId);
  if (r?.justClosed) await onGoalClosed(user.id, goalId);
  await trackMission(user.id, "IDP_UPDATE");
  back(`/me/idp/${goalId}`, "อัปเดตความคืบหน้าแล้ว / Progress updated");
}

export async function uploadEvidence(fd: FormData) {
  const user = await requireUser();
  const goalId = String(fd.get("goalId"));
  const g = await ownGoal(user.id, goalId);
  if (!g) back("/me/idp", "Not allowed", "err");
  const activityId = String(fd.get("activityId"));
  const file = fd.get("file") as File | null;
  const url = String(fd.get("url") || "") || null;
  let fileId: string | null = null;
  if (file && file.size > 0) {
    if (file.size > 8 * 1024 * 1024) back(`/me/idp/${goalId}`, "ไฟล์ต้องไม่เกิน 8MB / Max 8MB", "err");
    const [f] = await db.insert(schema.files).values({ name: file.name, mime: file.type || "application/octet-stream", size: file.size, data: Buffer.from(await file.arrayBuffer()) }).returning({ id: schema.files.id });
    fileId = f.id;
  }
  if (!fileId && !url) back(`/me/idp/${goalId}`, "แนบไฟล์หรือลิงก์ / Attach a file or link", "err");
  await db.insert(schema.evidence).values({ activityId, fileId, url, note: String(fd.get("note") || "") || null });
  const act = await db.query.idpActivities.findFirst({ where: eq(schema.idpActivities.id, activityId) });
  if (user.managerId) await notify(user.managerId, "EVIDENCE_SUBMITTED", { employee: `${user.firstName} ${user.lastName}`, activity: act?.title ?? "" }, `/team/idp/${user.id}`);
  await trackMission(user.id, "IDP_UPDATE");
  await logActivity(user.id, "IDP", "UPLOAD_EVIDENCE", act?.title);
  back(`/me/idp/${goalId}`, "ส่งหลักฐานแล้ว รอหัวหน้าตรวจ / Evidence submitted");
}

// ---------- LMS ----------
export async function enrollCourse(fd: FormData) {
  const user = await requireUser();
  const courseId = String(fd.get("courseId"));
  await enroll(user.id, courseId, String(fd.get("source") || "SELF"));
  await syncIdpActivities(user.id, courseId);
  revalidatePath("/me/learning");
  back(`/me/learning/course/${courseId}`, "ลงทะเบียนเรียนแล้ว / Enrolled");
}

/** Grades an in-lesson quiz on the server (client only sends chosen option + elapsed time). */
export async function gradeQuiz(input: { courseId: string; lessonId: string; answers: { questionId: string; choice: number; ms: number }[] }) {
  const user = await requireUser();
  const e = await db.query.enrollments.findFirst({ where: and(eq(schema.enrollments.userId, user.id), eq(schema.enrollments.courseId, input.courseId)) });
  if (!e) throw new Error("Not enrolled");
  const qs = await db.query.questions.findMany({ where: and(eq(schema.questions.lessonId, input.lessonId), eq(schema.questions.kind, "QUIZ")) });
  const graded = input.answers.map((a) => {
    const q = qs.find((x) => x.id === a.questionId);
    return { correct: Boolean(q && q.correctIndex === a.choice), ms: Math.max(0, Math.min(a.ms, 60000)), correctIndex: q?.correctIndex ?? -1 };
  });
  const r = await completeLesson(e.id, input.lessonId, graded.map(({ correct, ms }) => ({ correct, ms })));
  revalidatePath(`/me/learning/course/${input.courseId}`);
  return { ...r, graded };
}

export async function markLessonDone(fd: FormData) {
  const user = await requireUser();
  const courseId = String(fd.get("courseId"));
  const lessonId = String(fd.get("lessonId"));
  const e = await db.query.enrollments.findFirst({ where: and(eq(schema.enrollments.userId, user.id), eq(schema.enrollments.courseId, courseId)) });
  if (!e) back(`/me/learning/course/${courseId}`, "Not enrolled", "err");
  await completeLesson(e!.id, lessonId);
  back(`/me/learning/course/${courseId}/lesson/${lessonId}`, "บันทึกการเรียนแล้ว / Lesson completed");
}

export async function takeTest(input: { courseId: string; type: "PRE" | "POST"; answers: Record<string, number> }) {
  const user = await requireUser();
  const e = await db.query.enrollments.findFirst({ where: and(eq(schema.enrollments.userId, user.id), eq(schema.enrollments.courseId, input.courseId)) });
  if (!e) throw new Error("Not enrolled");
  const r = await submitTest(e.id, input.type, input.answers);
  revalidatePath(`/me/learning/course/${input.courseId}`);
  return r;
}

// ---------- Rewards ----------
export async function redeemReward(fd: FormData) {
  const user = await requireUser();
  const rewardId = String(fd.get("rewardId"));
  const r = await db.query.rewards.findFirst({ where: eq(schema.rewards.id, rewardId) });
  if (!r || !r.active) back("/me/rewards", "Reward not available", "err");
  if (r!.stock <= 0) back(`/me/rewards/${rewardId}`, "ของรางวัลหมด / Out of stock", "err");
  const balance = await pointBalance(user.id);
  if (balance < r!.pointsCost) back(`/me/rewards/${rewardId}`, "แต้มไม่พอ / Not enough points", "err");
  const [red] = await db.insert(schema.redemptions).values({ userId: user.id, rewardId, points: r!.pointsCost, note: String(fd.get("note") || "") || null }).returning();
  await db.insert(schema.pointTransactions).values({ userId: user.id, amount: -r!.pointsCost, reason: `Redeem: ${r!.name}`, sourceType: "REDEEM", sourceId: red.id });
  await db.update(schema.rewards).set({ stock: sql`${schema.rewards.stock} - 1` }).where(eq(schema.rewards.id, rewardId));
  await logActivity(user.id, "REWARD", "REDEEM", r!.name);
  back("/me/rewards/history", "ส่งคำขอแลกรางวัลแล้ว รอ Admin อนุมัติ / Redemption requested");
}

export async function cancelRedemption(fd: FormData) {
  const user = await requireUser();
  const red = await db.query.redemptions.findFirst({ where: eq(schema.redemptions.id, String(fd.get("id"))), with: { reward: true } });
  if (!red || red.userId !== user.id || red.status !== "PENDING") back("/me/rewards/history", "Cannot cancel", "err");
  await db.update(schema.redemptions).set({ status: "REJECTED", note: "Cancelled by employee", updatedAt: new Date() }).where(eq(schema.redemptions.id, red!.id));
  await db.insert(schema.pointTransactions).values({ userId: user.id, amount: red!.points, reason: `Refund: ${red!.reward.name}`, sourceType: "REFUND", sourceId: red!.id });
  await db.update(schema.rewards).set({ stock: sql`${schema.rewards.stock} + 1` }).where(eq(schema.rewards.id, red!.rewardId));
  back("/me/rewards/history", "ยกเลิกแล้ว คืนแต้มเรียบร้อย / Cancelled & refunded");
}

// ---------- Notifications ----------
export async function markAllRead() {
  const user = await requireUser();
  await db.update(schema.notifications).set({ readAt: new Date() }).where(and(eq(schema.notifications.userId, user.id), isNull(schema.notifications.readAt)));
  revalidatePath("/me", "layout");
  back("/me/notifications", "อ่านทั้งหมดแล้ว / All marked as read");
}

export async function openNotification(fd: FormData) {
  const user = await requireUser();
  const n = await db.query.notifications.findFirst({ where: and(eq(schema.notifications.id, String(fd.get("id"))), eq(schema.notifications.userId, user.id)) });
  if (n && !n.readAt) await db.update(schema.notifications).set({ readAt: new Date() }).where(eq(schema.notifications.id, n.id));
  redirect(n?.link || "/me/notifications");
}


export async function markNotificationRead(fd: FormData) {
  const user = await requireUser();
  await db.update(schema.notifications).set({ readAt: new Date() })
    .where(and(eq(schema.notifications.id, String(fd.get("id"))), eq(schema.notifications.userId, user.id), isNull(schema.notifications.readAt)));
  revalidatePath("/me", "layout");
}
