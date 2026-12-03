import { notFound, redirect } from "next/navigation";
import { and, eq } from "drizzle-orm";
import { CheckCircle2 } from "lucide-react";
import { db, schema } from "@/db";
import { getLang, requireUser } from "@/lib/session";
import { tr } from "@/lib/i18n";
import LessonPlayerView from "@/components/v1/nested/LessonPlayer";
import { QuizRunner } from "@/components/quiz";

export default async function LessonPlayer({ params }: { params: Promise<{ id: string; lessonId: string }> }) {
  const user = await requireUser();
  const lang = await getLang();
  const t = tr(lang);
  const { id, lessonId } = await params;
  const course = await db.query.courses.findFirst({ where: eq(schema.courses.id, id), with: { lessons: true } });
  if (!course) notFound();
  const e = await db.query.enrollments.findFirst({ where: and(eq(schema.enrollments.userId, user.id), eq(schema.enrollments.courseId, id)), with: { lessons: true } });
  if (!e) redirect(`/me/learning/course/${id}`);
  if (course.pretestEnabled && e.pretestScore === null) redirect(`/me/learning/course/${id}/test?type=PRE`);
  const lessons = [...course.lessons].sort((a, b) => a.order - b.order);
  const lesson = lessons.find((l) => l.id === lessonId);
  if (!lesson) notFound();
  const idx = lessons.indexOf(lesson);
  const prog = e.lessons.find((l) => l.lessonId === lessonId);
  const quiz = (await db.query.questions.findMany({ where: and(eq(schema.questions.lessonId, lessonId), eq(schema.questions.kind, "QUIZ")) })).slice(0, 5);
  const next = lessons[idx + 1];
  const nextHref = next ? `/me/learning/course/${id}/lesson/${next.id}` : `/me/learning/course/${id}/test?type=POST`;
  const done = new Set(e.lessons.filter((l) => l.completedAt).map((l) => l.lessonId));

  const src = lesson.fileId ? `/api/files/${lesson.fileId}` : lesson.contentUrl;
  const isYoutube = /youtube\.com|youtu\.be/.test(lesson.contentUrl ?? "");
  const quizSlot = quiz.length > 0
    ? (prog?.quizScore != null
      ? <div className="nx"><div className="alert alert-success"><CheckCircle2 /> {t(`ทำ Quiz แล้ว: ${prog.quizScore}/${quiz.length} (+${prog.quizPoints ?? 0} pts)`, `Quiz done: ${prog.quizScore}/${quiz.length} (+${prog.quizPoints ?? 0} pts)`)}</div></div>
      : e.status === "LOCKED" ? null
      : <div className="nx"><QuizRunner courseId={id} lessonId={lessonId} questions={quiz.map((q) => ({ id: q.id, text: q.text, options: q.options }))} nextHref={nextHref} lang={lang} /></div>)
    : null;

  return (
    <LessonPlayerView
      course={{ id, title: lang === "th" && course.titleTh ? course.titleTh : course.title }}
      lessons={lessons.map((l) => ({ id: l.id, title: l.title, done: done.has(l.id) }))}
      lesson={{
        id: lesson.id, title: lesson.title, type: lesson.type, durationMin: lesson.durationMin, summary: lesson.summary,
        mediaSrc: src ? (isYoutube ? src.replace("watch?v=", "embed/") : src) : null,
        kind: !src ? null : isYoutube ? ("youtube" as const) : lesson.type === "VIDEO" ? ("video" as const) : ("pdf" as const),
      }}
      progress={e.progress}
      hasQuiz={quiz.length > 0}
      prevHref={idx > 0 ? `/me/learning/course/${id}/lesson/${lessons[idx - 1].id}` : null}
      nextHref={nextHref}
      quizSlot={quizSlot}
    />
  );
}
