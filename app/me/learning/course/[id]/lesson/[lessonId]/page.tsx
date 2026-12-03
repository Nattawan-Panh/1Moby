import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { and, eq } from "drizzle-orm";
import { CheckCircle2, PlayCircle, FileText, Circle } from "lucide-react";
import { db, schema } from "@/db";
import { getLang, requireUser } from "@/lib/session";
import { tr } from "@/lib/i18n";
import { markLessonDone } from "@/app/me/actions";
import { Card, Bar, Badge, PageHead } from "@/components/ui";
import { Submit } from "@/components/client";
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

  return (
    <>
      <PageHead crumbs={[{ label: t("การเรียนของฉัน", "My Learning"), href: "/me/learning" }, { label: course.title, href: `/me/learning/course/${id}` }, { label: `${idx + 1}. ${lesson.title}` }]} title="" />
      <div className="grid g-main">
        <div className="stack">
          <Card>
            <div className="row" style={{ marginBottom: 12 }}><Badge tone="blue">{t("บทที่", "Lesson")} {idx + 1}</Badge><Badge tone="gray">{lesson.type === "VIDEO" ? "Video" : "PDF"}</Badge><span className="xs muted">{lesson.durationMin} min</span><span className="xs" style={{ color: "var(--orange)", fontWeight: 700 }}>Quiz ≤ 50 pts</span></div>
            {lesson.type === "VIDEO" && (lesson.contentUrl || lesson.fileId) && (
              /youtube\.com|youtu\.be/.test(lesson.contentUrl ?? "")
                ? <iframe src={lesson.contentUrl!.replace("watch?v=", "embed/")} style={{ width: "100%", aspectRatio: "16/9", border: 0, borderRadius: 12 }} allowFullScreen />
                : <video className="player" controls src={lesson.fileId ? `/api/files/${lesson.fileId}` : lesson.contentUrl!} />
            )}
            {lesson.type === "PDF" && lesson.fileId && <iframe src={`/api/files/${lesson.fileId}`} style={{ width: "100%", height: 560, border: "1px solid var(--line)", borderRadius: 12 }} />}
            {lesson.type === "PDF" && !lesson.fileId && lesson.contentUrl && <iframe src={lesson.contentUrl} style={{ width: "100%", height: 560, border: "1px solid var(--line)", borderRadius: 12 }} />}
            <h2 style={{ fontSize: 19, fontWeight: 800, margin: "16px 0 8px" }}>{idx + 1}. {lesson.title}</h2>
            {lesson.summary && <div className="reader">{lesson.summary}</div>}
            <div className="row between mt16">
              {idx > 0 ? <Link href={`/me/learning/course/${id}/lesson/${lessons[idx - 1].id}`} className="btn btn-outline">← {t("ก่อนหน้า", "Previous")}</Link> : <span />}
              {!quiz.length && !prog?.completedAt && <form action={markLessonDone}><input type="hidden" name="courseId" value={id} /><input type="hidden" name="lessonId" value={lessonId} /><Submit>{t("เรียนจบบทนี้", "Mark as complete")}</Submit></form>}
              {(prog?.completedAt || !quiz.length) && <Link href={nextHref} className="btn btn-primary">{next ? t("บทถัดไป", "Next Lesson") : "Post-test"} →</Link>}
            </div>
          </Card>
          {quiz.length > 0 && (prog?.quizScore != null
            ? <div className="alert alert-success"><CheckCircle2 /> {t(`ทำ Quiz แล้ว: ${prog.quizScore}/${quiz.length} (+${prog.quizPoints ?? 0} pts)`, `Quiz done: ${prog.quizScore}/${quiz.length} (+${prog.quizPoints ?? 0} pts)`)}</div>
            : e.status === "LOCKED" ? null
            : <QuizRunner courseId={id} lessonId={lessonId} questions={quiz.map((q) => ({ id: q.id, text: q.text, options: q.options }))} nextHref={nextHref} lang={lang} />)}
        </div>
        <Card title={t("ความคืบหน้าคอร์ส", "Course Progress")} action={<b style={{ color: "var(--primary)" }}>{e.progress}%</b>}>
          <Bar value={e.progress} /><div className="xs muted mt8">{done.size} / {lessons.length} {t("บทเรียน", "lessons completed")}</div>
          <div className="stack mt12" style={{ gap: 6 }}>
            {lessons.map((l, i) => (
              <Link key={l.id} href={`/me/learning/course/${id}/lesson/${l.id}`} className="lesson-row" style={l.id === lessonId ? { borderColor: "var(--primary)", background: "var(--primary-50)" } : undefined}>
                {done.has(l.id) ? <CheckCircle2 size={17} color="var(--green)" /> : l.id === lessonId ? <PlayCircle size={17} color="var(--primary)" /> : <Circle size={17} color="#c3cad6" />}
                <div className="grow"><div className="small bold">{i + 1}. {l.title}</div><div className="xs muted">{l.type === "VIDEO" ? <PlayCircle size={11} /> : <FileText size={11} />} {l.durationMin} min</div></div>
              </Link>
            ))}
          </div>
        </Card>
      </div>
    </>
  );
}
