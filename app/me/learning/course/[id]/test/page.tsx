import { notFound, redirect } from "next/navigation";
import { and, eq } from "drizzle-orm";
import { db, schema } from "@/db";
import { getLang, requireUser } from "@/lib/session";
import { tr } from "@/lib/i18n";
import { drawTest } from "@/lib/services/lms";
import { PageHead } from "@/components/ui";
import { TestRunner } from "@/components/quiz";
import { GAMIFICATION } from "@/lib/constants";

export default async function TestPage({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ type?: string }> }) {
  const user = await requireUser();
  const lang = await getLang();
  const t = tr(lang);
  const { id } = await params;
  const type = (await searchParams).type === "PRE" ? "PRE" : "POST";
  const course = await db.query.courses.findFirst({ where: eq(schema.courses.id, id), with: { lessons: true } });
  if (!course) notFound();
  const e = await db.query.enrollments.findFirst({ where: and(eq(schema.enrollments.userId, user.id), eq(schema.enrollments.courseId, id)), with: { lessons: true } });
  if (!e) redirect(`/me/learning/course/${id}`);
  if (type === "PRE" && e.pretestScore !== null) redirect(`/me/learning/course/${id}?err=${encodeURIComponent("ทำ Pre-test แล้ว / Pre-test already taken")}`);
  if (type === "POST") {
    const allDone = course.lessons.every((l) => e.lessons.some((p) => p.lessonId === l.id && p.completedAt));
    if (!allDone) redirect(`/me/learning/course/${id}?err=${encodeURIComponent("เรียนให้ครบทุกบทก่อน / Complete all lessons first")}`);
    if (e.status === "LOCKED" || e.status === "COMPLETED") redirect(`/me/learning/course/${id}`);
  }
  const qs = await drawTest(id, GAMIFICATION.postTestQuestions);
  return (
    <>
      <PageHead crumbs={[{ label: t("การเรียนของฉัน", "My Learning"), href: "/me/learning" }, { label: course.title, href: `/me/learning/course/${id}` }, { label: type === "PRE" ? "Pre-test" : "Post-test" }]}
        title={`${type === "PRE" ? "Pre-test" : "Post-test"} — ${course.title}`}
        sub={type === "PRE" ? t("วัดความรู้ก่อนเรียน ไม่มีผลต่อการผ่านคอร์ส", "Baseline knowledge check — does not affect passing")
          : t(`${qs.length} ข้อ สุ่มจากคลังข้อสอบ · เกณฑ์ผ่าน ${course.passingScore}% · ครั้งที่ ${e.posttestAttempts + 1}/3 (ไม่ผ่าน 3 ครั้งจะถูกล็อก)`, `${qs.length} random questions · pass mark ${course.passingScore}% · attempt ${e.posttestAttempts + 1}/3 (locks after 3 fails)`)} />
      <TestRunner courseId={id} type={type} questions={qs} lang={lang} />
    </>
  );
}
