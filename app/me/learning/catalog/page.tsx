import { eq, inArray } from "drizzle-orm";
import { db, schema } from "@/db";
import { requireUser } from "@/lib/session";
import CourseCatalogPage, { type CatalogCourse, type CatalogProgress } from "@/components/v1/nested/CourseCatalog";

import { dur, COURSE_ICON as ICON } from "@/lib/v1format";

export default async function Catalog() {
  const user = await requireUser();
  const all = await db.query.courses.findMany({
    where: eq(schema.courses.published, true),
    with: { lessons: true },
    orderBy: (c, { asc }) => [asc(c.category), asc(c.title)],
  });
  const ens = await db.query.enrollments.findMany({ where: eq(schema.enrollments.userId, user.id) });
  const lp = ens.length ? await db.query.lessonProgress.findMany({ where: inArray(schema.lessonProgress.enrollmentId, ens.map((e) => e.id)) }) : [];

  const courses: CatalogCourse[] = all.map((c) => ({
    id: c.id,
    title: c.title,
    titleTh: c.titleTh,
    category: c.category,
    description: c.description,
    lessons: c.lessons.length,
    duration: dur(c.durationMin),
    color: c.coverColor,
    icon: ICON[c.category] ?? "📘",
    href: `/me/learning/course/${c.id}`,
  }));
  const progressData: Record<string, CatalogProgress> = {};
  for (const c of all) {
    const e = ens.find((x) => x.courseId === c.id);
    const done = e ? lp.filter((p) => p.enrollmentId === e.id && p.completedAt).length : 0;
    progressData[c.id] = {
      completedLessons: done,
      progress: e?.progress ?? 0,
      postTestScore: e?.posttestBest ?? 0,
      status: e?.status === "COMPLETED" ? "Completed" : e ? "In Progress" : "Not Started",
    };
  }
  return <CourseCatalogPage courses={courses} progressData={progressData} />;
}
