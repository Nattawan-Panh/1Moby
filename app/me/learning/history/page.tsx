import { eq, inArray } from "drizzle-orm";
import { db, schema } from "@/db";
import { requireUser } from "@/lib/session";
import LearningHistoryPage, { type CourseHistory } from "@/components/v1/nested/LearningHistory";

export default async function LearningHistory() {
  const user = await requireUser();
  const ens = await db.query.enrollments.findMany({
    where: eq(schema.enrollments.userId, user.id),
    with: { course: { with: { lessons: true } } },
    orderBy: (e, { desc }) => [desc(e.createdAt)],
  });
  const lp = ens.length ? await db.query.lessonProgress.findMany({ where: inArray(schema.lessonProgress.enrollmentId, ens.map((e) => e.id)) }) : [];
  const history: CourseHistory[] = ens.map((e) => {
    const lessons = [...e.course.lessons].sort((a, b) => a.order - b.order);
    const done = new Set(lp.filter((p) => p.enrollmentId === e.id && p.completedAt).map((p) => p.lessonId));
    const next = lessons.find((l) => !done.has(l.id)) ?? lessons[lessons.length - 1];
    return {
      id: e.courseId,
      title: e.course.title,
      titleTh: e.course.titleTh,
      category: e.course.category,
      totalLessons: lessons.length,
      lessonHref: next ? `/me/learning/course/${e.courseId}/lesson/${next.id}` : `/me/learning/course/${e.courseId}`,
      completedLessons: done.size,
      progress: e.progress,
      score: e.posttestBest,
      status: e.status === "COMPLETED" ? "Completed" : done.size > 0 || e.progress > 0 ? "In Progress" : "Not Started",
      lastLesson: done.size + 1,
    };
  });
  return <LearningHistoryPage history={history} />;
}
