import { eq, inArray } from "drizzle-orm";
import { db, schema } from "@/db";
import { getLang, requireUser } from "@/lib/session";
import { recommendForUser } from "@/lib/services/recommend";
import { daysUntil, fmtDate } from "@/components/ui";
import { V1Data } from "@/components/v1/data";
import MyLearningPage from "@/components/v1/employee/learning/MyLearningPage";
import type { CourseItem, LearningPathStep, LearningStatus, LearningTab, LearningTone } from "@/components/v1/employee/learning/myLearningTypes";

const L = (th: string, en: string = th) => ({ th, en });
const TONES: LearningTone[] = ["purple", "blue", "orange", "green"];
const TAB_ALIAS: Record<string, LearningTab> = { mine: "my-courses", rec: "recommended", recommended: "recommended", all: "catalog", catalog: "catalog", paths: "path", path: "path" };

export default async function MyLearning({ searchParams }: { searchParams: Promise<{ tab?: string }> }) {
  const user = await requireUser();
  const lang = await getLang();
  const { tab } = await searchParams;

  const allCourses = await db.query.courses.findMany({
    where: eq(schema.courses.published, true),
    with: { lessons: true, questions: true, competencies: { with: { competency: true } } },
    orderBy: (c, { asc }) => [asc(c.title)],
  });
  const ens = await db.query.enrollments.findMany({ where: eq(schema.enrollments.userId, user.id) });
  const lp = ens.length
    ? await db.query.lessonProgress.findMany({ where: inArray(schema.lessonProgress.enrollmentId, ens.map((e) => e.id)) })
    : [];
  const certs = await db.query.certificates.findMany({ where: eq(schema.certificates.userId, user.id), orderBy: (c, { desc }) => [desc(c.issuedAt)] });
  const recs = await recommendForUser(user.id);
  const recIds = new Set(recs.flatMap((r) => r.courses.map((c) => c.id)));
  const byCourse = new Map(ens.map((e) => [e.courseId, e]));
  const certSet = new Set(certs.map((c) => c.courseId));

  const courses: CourseItem[] = allCourses
    .map((c, i) => {
      const e = byCourse.get(c.id);
      const lessonsDone = e ? lp.filter((p) => p.enrollmentId === e.id && p.completedAt).length : 0;
      const quizLessons = new Set(c.questions.filter((q) => q.kind === "QUIZ" && q.lessonId).map((q) => q.lessonId));
      const quizDone = e ? lp.filter((p) => p.enrollmentId === e.id && p.quizScore !== null && quizLessons.has(p.lessonId)).length : 0;
      const quizStatus: LearningStatus = !quizLessons.size ? "Not Available" : !e ? "Not Started" : quizDone >= quizLessons.size ? "Completed" : quizDone ? "In Progress" : "Not Started";
      const passed = e?.status === "COMPLETED";
      const postTestStatus: LearningStatus = passed ? "Passed" : e?.posttestAttempts ? "In Progress" : e && lessonsDone >= c.lessons.length && c.lessons.length ? "Pending" : "Not Started";
      const hasCert = certSet.has(c.id);
      const comps = c.competencies.map((x) => x.competency);
      const title = lang === "th" && c.titleTh ? c.titleTh : c.title;
      return {
        id: c.id,
        title: L(c.titleTh || c.title, c.title),
        subtitle: L(`${c.category} · ${c.durationMin} นาที`, `${c.category} · ${c.durationMin} min`),
        source: "Learning" as const,
        category: L(c.difficulty),
        imageLabel: title.toUpperCase(),
        tags: comps.slice(0, 3).map((x) => L(x.nameTh || x.nameEn, x.nameEn)),
        competencyTags: [...new Set(comps.map((x) => x.group))].map((g) => L(g)),
        skillTags: [],
        courseProgress: e?.progress ?? 0,
        lessonCompleted: lessonsDone,
        lessonTotal: c.lessons.length,
        quizStatus,
        postTestStatus,
        certificateStatus: (hasCert ? "Completed" : passed ? "Pending" : "Not Available") as LearningStatus,
        isEnrolled: !!e,
        isRecommended: recIds.has(c.id),
        canViewCertificate: hasCert,
        actionHref: `/me/learning/course/${c.id}`,
        detailHref: `/me/learning/course/${c.id}`,
        certificateHref: `/me/learning/certificate/${c.id}`,
        tone: TONES[i % TONES.length],
      };
    })
    // enrolled first (active before completed), then recommended, then the rest
    .sort((a, b) => Number(b.isEnrolled) - Number(a.isEnrolled) || Number(a.courseProgress === 100) - Number(b.courseProgress === 100) || Number(b.isRecommended) - Number(a.isRecommended));

  const enrolled = courses.filter((c) => c.isEnrolled);
  const active = ens.filter((e) => e.status !== "COMPLETED");
  const overall = enrolled.length ? Math.round(enrolled.reduce((s, c) => s + c.courseProgress, 0) / enrolled.length) : 0;
  const lessonsDone = enrolled.reduce((s, c) => s + c.lessonCompleted, 0);
  const lessonsTotal = enrolled.reduce((s, c) => s + c.lessonTotal, 0);
  const posttestTaken = ens.filter((e) => e.posttestAttempts > 0).length;
  const posttestPassed = ens.filter((e) => e.status === "COMPLETED").length;
  const pct = (a: number, b: number) => (b ? Math.round((a / b) * 100) : 0);

  const learningKpis = [
    { title: L("คอร์สที่กำลังเรียน", "Active Courses"), value: String(active.length), detail: L("คอร์ส Learning ที่ลงทะเบียนไว้", "Enrolled learning courses"), progress: pct(active.length, Math.max(1, ens.length)), icon: "📘", tone: "blue" as const },
    { title: L("ความคืบหน้าการเรียน", "Overall Learning Progress"), value: `${overall}%`, detail: L(`เฉลี่ยจาก ${enrolled.length} คอร์ส`, `Average of ${enrolled.length} courses`), progress: overall, icon: "📈", tone: "blue" as const },
    { title: L("บทเรียนที่สำเร็จ", "Lessons Completed"), value: `${lessonsDone} / ${lessonsTotal}`, detail: L("บทเรียน Learning ที่เรียนครบ", "Completed learning lessons"), progress: pct(lessonsDone, lessonsTotal), icon: "✅", tone: "green" as const },
    { title: L("Post-test ผ่านแล้ว", "Post-test Passed"), value: `${posttestPassed} / ${Math.max(posttestTaken, posttestPassed)}`, detail: L("ผ่านเกณฑ์หลังเรียน", "Passed post-learning tests"), progress: pct(posttestPassed, Math.max(posttestTaken, posttestPassed)), icon: "🧾", tone: "purple" as const },
    { title: L("Certificate ที่ได้รับ", "Certificates Earned"), value: String(certs.length), detail: L("ใบรับรองที่พร้อมใช้งาน", "Available certificates"), progress: pct(certs.length, Math.max(1, ens.length)), icon: "🏅", tone: "orange" as const },
  ];

  const paths = await db.query.learningPaths.findMany({ with: { courses: { with: { course: true } } } });
  const myPaths = paths.filter((p) => p.audience === "ALL" || p.audience.split(",").includes(user.level));
  const learningPathSteps: LearningPathStep[] = myPaths.slice(0, 4).map((p, i) => {
    const total = p.courses.length;
    const done = p.courses.filter((pc) => byCourse.get(pc.courseId)?.status === "COMPLETED").length;
    const started = p.courses.some((pc) => byCourse.has(pc.courseId));
    return { order: i + 1, title: L(p.title), completedCourses: done, totalCourses: total, status: done >= total && total ? "Completed" : started ? "In Progress" : "Not Started" };
  });

  const learnedMin = ens.reduce((a, e) => a + Math.round(((allCourses.find((c) => c.id === e.courseId)?.durationMin ?? 0) * e.progress) / 100), 0);
  const monthStart = new Date(new Date().getFullYear(), new Date().getMonth(), 1);
  const summaryItems = [
    { icon: "⏱️", label: L("ชั่วโมงเรียนทั้งหมด", "Total Learning Hours"), value: `${Math.floor(learnedMin / 60)}h ${learnedMin % 60}m` },
    { icon: "📗", label: L("คอร์สที่ได้รับมอบหมาย", "Assigned Courses"), value: String(ens.filter((e) => e.source !== "SELF").length) },
    { icon: "⭐", label: L("คอร์สแนะนำ", "Recommended"), value: String(recIds.size) },
    { icon: "✅", label: L("สำเร็จเดือนนี้", "Completed This Month"), value: String(ens.filter((e) => e.completedAt && e.completedAt >= monthStart).length) },
  ];

  const upcomingItems = active
    .filter((e) => e.dueDate)
    .sort((a, b) => +a.dueDate! - +b.dueDate!)
    .slice(0, 3)
    .map((e) => {
      const c = allCourses.find((x) => x.id === e.courseId)!;
      const d = daysUntil(e.dueDate) ?? 0;
      return {
        title: L(c.titleTh || c.title, c.title),
        dueDate: L(`ครบกำหนด ${fmtDate(e.dueDate, "th")}`, `Due: ${fmtDate(e.dueDate, "en")}`),
        remaining: d < 0 ? L(`เลยกำหนด ${-d} วัน`, `${-d} days overdue`) : L(`เหลือ ${d} วัน`, `${d} days left`),
      };
    });

  const recommendedFocus = recs.slice(0, 3).map((r) => {
    const g = Math.abs(r.gap);
    return {
      title: L(r.competency),
      detail: g >= 2 ? L("ช่องว่างทักษะลำดับสูง", "High priority skill gap") : L("ช่องว่างทักษะลำดับกลาง", "Medium priority skill gap"),
      priority: g >= 2 ? L("High") : L("Medium"),
      tone: (g >= 2 ? "orange" : "yellow") as "orange" | "yellow",
    };
  });

  return (
    <V1Data
      value={{
        initialTab: TAB_ALIAS[tab ?? ""] ?? "my-courses",
        learningKpis, courses, learningPathSteps, upcomingItems, recommendedFocus, summaryItems,
        certificateInfo: { count: certs.length, latestHref: certs[0] ? `/me/learning/certificate/${certs[0].courseId}` : null },
      }}
    >
      <MyLearningPage />
    </V1Data>
  );
}
