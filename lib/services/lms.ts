import { and, eq, sql } from "drizzle-orm";
import { db, schema } from "@/db";
import { GAMIFICATION } from "@/lib/constants";
import { awardPoints, checkBadges, trackMission } from "./gamification";
import { notify } from "./notify";
import { refreshGoal } from "./recommend";
import { logActivity } from "./log";

export async function enroll(userId: string, courseId: string, source = "SELF") {
  const existing = await db.query.enrollments.findFirst({
    where: and(eq(schema.enrollments.userId, userId), eq(schema.enrollments.courseId, courseId)),
  });
  if (existing) return existing;
  const [e] = await db.insert(schema.enrollments).values({ userId, courseId, source }).returning();
  await logActivity(userId, "LMS", "ENROLL", courseId);
  return e;
}

/** Quiz points: speed-based per correct answer (8/6/5/4) + perfect bonus, capped per lesson. */
export function quizPoints(answers: { correct: boolean; ms: number }[], answerSeconds = GAMIFICATION.quizAnswerSeconds) {
  let pts = 0;
  for (const a of answers) {
    if (!a.correct) continue;
    const ratio = a.ms / (answerSeconds * 1000);
    pts += ratio <= 0.25 ? 8 : ratio <= 0.5 ? 6 : ratio <= 0.75 ? 5 : 4;
  }
  if (answers.length && answers.every((a) => a.correct)) pts += GAMIFICATION.quizPerfectBonus;
  return Math.min(pts, GAMIFICATION.quizLessonCap);
}

async function syncProgress(enrollmentId: string) {
  const e = await db.query.enrollments.findFirst({ where: eq(schema.enrollments.id, enrollmentId) });
  if (!e) return;
  const [{ total }] = await db.select({ total: sql<number>`count(*)` }).from(schema.lessons).where(eq(schema.lessons.courseId, e.courseId));
  const [{ done }] = await db.select({ done: sql<number>`count(*)` }).from(schema.lessonProgress)
    .where(and(eq(schema.lessonProgress.enrollmentId, enrollmentId), sql`${schema.lessonProgress.completedAt} is not null`));
  // lessons = 80%, post-test pass = final 20%
  const lessonPct = Number(total) ? Number(done) / Number(total) : 0;
  const progress = e.status === "COMPLETED" ? 100 : Math.round(lessonPct * 80);
  await db.update(schema.enrollments).set({
    progress,
    status: e.status === "COMPLETED" || e.status === "LOCKED" ? e.status : progress > 0 ? "IN_PROGRESS" : "ENROLLED",
    startedAt: e.startedAt ?? new Date(),
  }).where(eq(schema.enrollments.id, enrollmentId));
  await syncIdpActivities(e.userId, e.courseId);
}

/** Keeps IDP activities that point at this course in sync with the enrollment (LMS → IDP auto update). */
export async function syncIdpActivities(userId: string, courseId: string) {
  const e = await db.query.enrollments.findFirst({ where: and(eq(schema.enrollments.userId, userId), eq(schema.enrollments.courseId, courseId)) });
  const rows = await db
    .select({ act: schema.idpActivities })
    .from(schema.idpActivities)
    .innerJoin(schema.idpGoals, eq(schema.idpGoals.id, schema.idpActivities.goalId))
    .innerJoin(schema.idps, eq(schema.idps.id, schema.idpGoals.idpId))
    .where(and(eq(schema.idps.userId, userId), eq(schema.idpActivities.courseId, courseId)));
  for (const { act } of rows) {
    const progress = e?.progress ?? 0;
    const status = e?.status === "COMPLETED" ? "COMPLETED" : progress > 0 ? "IN_PROGRESS" : "NOT_STARTED";
    await db.update(schema.idpActivities).set({ progress, status }).where(eq(schema.idpActivities.id, act.id));
    const r = await refreshGoal(act.goalId);
    if (r?.justClosed) await onGoalClosed(userId, act.goalId);
  }
}

export async function onGoalClosed(userId: string, goalId: string) {
  const pts = await db.query.pointRules.findFirst({ where: eq(schema.pointRules.key, "IDP_GOAL") });
  await awardPoints(userId, pts?.active === false ? 0 : pts?.points ?? GAMIFICATION.idpGoalPoints, "IDP goal completed", "IDP_GOAL", goalId);
  await checkBadges(userId);
}

export async function completeLesson(enrollmentId: string, lessonId: string, quiz?: { correct: boolean; ms: number }[]) {
  const e = await db.query.enrollments.findFirst({ where: eq(schema.enrollments.id, enrollmentId) });
  if (!e) throw new Error("Enrollment not found");
  if (e.status === "LOCKED") throw new Error("Course is locked");
  const existing = await db.query.lessonProgress.findFirst({
    where: and(eq(schema.lessonProgress.enrollmentId, enrollmentId), eq(schema.lessonProgress.lessonId, lessonId)),
  });
  // one quiz attempt per lesson
  const firstQuiz = quiz && quiz.length && existing?.quizScore == null;
  const score = firstQuiz ? quiz!.filter((q) => q.correct).length : existing?.quizScore ?? null;
  let points = existing?.quizPoints ?? null;
  if (firstQuiz) {
    points = await awardPoints(e.userId, quizPoints(quiz!), "Lesson quiz", "QUIZ", lessonId);
    if (score && score >= Math.ceil(quiz!.length * 0.6)) await trackMission(e.userId, "QUIZ_PASS");
  }
  if (existing) {
    await db.update(schema.lessonProgress).set({ completedAt: existing.completedAt ?? new Date(), quizScore: score, quizPoints: points })
      .where(eq(schema.lessonProgress.id, existing.id));
  } else {
    await db.insert(schema.lessonProgress).values({ enrollmentId, lessonId, completedAt: new Date(), quizScore: score, quizPoints: points });
  }
  if (!existing?.completedAt) await trackMission(e.userId, "LESSON_COMPLETE");
  await syncProgress(enrollmentId);
  if (firstQuiz) await checkBadges(e.userId);
  return { score, points };
}

/** Picks N random questions from the course test bank. */
export async function drawTest(courseId: string, n = GAMIFICATION.postTestQuestions) {
  const bank = await db.query.questions.findMany({ where: and(eq(schema.questions.courseId, courseId), eq(schema.questions.kind, "TEST")) });
  const shuffled = [...bank].sort(() => Math.random() - 0.5).slice(0, n);
  return shuffled.map((q) => ({ id: q.id, text: q.text, options: q.options }));
}

export async function submitTest(enrollmentId: string, type: "PRE" | "POST", answers: Record<string, number>) {
  const e = await db.query.enrollments.findFirst({ where: eq(schema.enrollments.id, enrollmentId), with: { course: true, user: true } });
  if (!e) throw new Error("Enrollment not found");
  const ids = Object.keys(answers);
  const qs = ids.length ? await db.query.questions.findMany({ where: (q, { inArray }) => inArray(q.id, ids) }) : [];
  const correct = qs.filter((q) => answers[q.id] === q.correctIndex).length;
  const total = qs.length || 1;
  const pct = Math.round((correct / total) * 100);

  if (type === "PRE") {
    await db.insert(schema.testAttempts).values({ enrollmentId, type, attemptNo: 1, score: pct, total, passed: true, answers });
    await db.update(schema.enrollments).set({ pretestScore: pct, startedAt: e.startedAt ?? new Date(), status: e.status === "ENROLLED" ? "IN_PROGRESS" : e.status })
      .where(eq(schema.enrollments.id, enrollmentId));
    return { pct, passed: true, attemptNo: 1, points: 0, locked: false, certificateCode: null as string | null };
  }

  if (e.status === "LOCKED") throw new Error("Post-test is locked");
  if (e.status === "COMPLETED") throw new Error("Course already completed");
  const attemptNo = e.posttestAttempts + 1;
  if (attemptNo > GAMIFICATION.postTestMaxAttempts) throw new Error("No attempts left");
  const passed = pct >= e.course.passingScore;
  await db.insert(schema.testAttempts).values({ enrollmentId, type, attemptNo, score: pct, total, passed, answers });
  let points = 0;
  let locked = false;
  let certificateCode: string | null = null;
  if (passed) {
    const rule = await db.query.pointRules.findFirst({ where: eq(schema.pointRules.key, `POSTTEST_${attemptNo}`) });
    points += await awardPoints(e.userId, rule?.points ?? GAMIFICATION.postTestPoints[attemptNo - 1] ?? 0, `Post-test passed (attempt ${attemptNo})`, "POSTTEST", e.courseId);
    const cr = await db.query.pointRules.findFirst({ where: eq(schema.pointRules.key, "COURSE_COMPLETE") });
    points += await awardPoints(e.userId, cr?.points ?? GAMIFICATION.courseCompletePoints, `Course completed: ${e.course.title}`, "COURSE", e.courseId);
    await db.update(schema.enrollments).set({
      status: "COMPLETED", progress: 100, completedAt: new Date(), posttestAttempts: attemptNo,
      posttestBest: Math.max(pct, e.posttestBest ?? 0),
    }).where(eq(schema.enrollments.id, enrollmentId));
    certificateCode = `1M-${new Date().getFullYear()}-${e.course.code}-${e.user.employeeCode}`;
    await db.insert(schema.certificates).values({ code: certificateCode, userId: e.userId, courseId: e.courseId }).onConflictDoNothing();
    await trackMission(e.userId, "COURSE_COMPLETE");
    await trackMission(e.userId, "POSTTEST_PASS");
    await notify(e.userId, "CERTIFICATE_ISSUED", { course: e.course.title }, `/me/learning/certificate/${e.courseId}`);
    await syncIdpActivities(e.userId, e.courseId);
    await checkBadges(e.userId);
  } else {
    locked = attemptNo >= GAMIFICATION.postTestMaxAttempts;
    await db.update(schema.enrollments).set({
      posttestAttempts: attemptNo, posttestBest: Math.max(pct, e.posttestBest ?? 0),
      status: locked ? "LOCKED" : e.status, lockedAt: locked ? new Date() : null,
    }).where(eq(schema.enrollments.id, enrollmentId));
    if (locked && e.user.managerId) {
      await notify(e.user.managerId, "POSTTEST_LOCKED", { employee: `${e.user.firstName} ${e.user.lastName}`, course: e.course.title }, `/team/learning`);
    }
  }
  await logActivity(e.userId, "LMS", `POSTTEST_${passed ? "PASS" : "FAIL"}`, `${e.course.code} ${pct}%`);
  return { pct, passed, attemptNo, points, locked, certificateCode };
}
