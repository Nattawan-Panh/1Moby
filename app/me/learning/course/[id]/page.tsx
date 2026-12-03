import { notFound } from "next/navigation";
import { and, eq } from "drizzle-orm";
import { db, schema } from "@/db";
import { getLang, requireUser } from "@/lib/session";
import { GAMIFICATION } from "@/lib/constants";
import { dur } from "@/lib/v1format";
import CourseDetail from "@/components/v1/nested/CourseDetail";

export default async function CourseDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const user = await requireUser();
  const lang = await getLang();
  const { id } = await params;
  const c = await db.query.courses.findFirst({ where: eq(schema.courses.id, id), with: { lessons: true, competencies: { with: { competency: true } } } });
  if (!c) notFound();
  const lessons = [...c.lessons].sort((a, b) => a.order - b.order);
  const e = await db.query.enrollments.findFirst({ where: and(eq(schema.enrollments.userId, user.id), eq(schema.enrollments.courseId, id)), with: { lessons: true } });
  const enrolled = await db.select({ n: schema.enrollments.id }).from(schema.enrollments).where(eq(schema.enrollments.courseId, id));

  return (
    <CourseDetail
      course={{
        id: c.id,
        title: c.title,
        titleTh: c.titleTh,
        category: c.category,
        instructor: c.instructor ?? "1Moby Learning Team",
        duration: dur(c.durationMin),
        description: c.description,
        passingScore: c.passingScore,
        lessons: lessons.map((l) => ({
          id: l.id,
          title: l.title,
          meta: `${l.type === "VIDEO" ? "Video" : "PDF"} · ${l.durationMin} ${lang === "th" ? "นาที" : "min"} · Quiz ${GAMIFICATION.quizQuestionsPerLesson} ${lang === "th" ? "ข้อ" : "questions"}`,
        })),
        competencies: c.competencies.map((cc) => ({ id: cc.competencyId, name: lang === "th" ? cc.competency.nameTh || cc.competency.nameEn : cc.competency.nameEn })),
      }}
      state={{
        enrolled: !!e,
        completedLessonIds: e?.lessons.filter((l) => l.completedAt).map((l) => l.lessonId) ?? [],
        needPre: Boolean(e && c.pretestEnabled && e.pretestScore === null),
        pretestEnabled: c.pretestEnabled,
        pretestScore: e?.pretestScore ?? null,
        postBest: e?.posttestBest ?? null,
        passed: e?.status === "COMPLETED",
        locked: e?.status === "LOCKED",
        attemptsLeft: GAMIFICATION.postTestMaxAttempts - (e?.posttestAttempts ?? 0),
        progress: e?.progress ?? 0,
        enrolledCount: enrolled.length,
      }}
    />
  );
}
