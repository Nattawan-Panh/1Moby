import Link from "next/link";
import { notFound } from "next/navigation";
import { and, eq } from "drizzle-orm";
import { PlayCircle, FileText, CheckCircle2, Lock, BookOpen, Clock, Layers, Award, ClipboardCheck, Circle } from "lucide-react";
import { db, schema } from "@/db";
import { getLang, requireUser } from "@/lib/session";
import { tr } from "@/lib/i18n";
import { enrollCourse } from "../../../actions";
import { Card, Ring, Badge, StatusBadge, Tabs, PageHead } from "@/components/ui";
import { Submit } from "@/components/client";
import { GAMIFICATION } from "@/lib/constants";

export default async function CourseDetail({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ tab?: string }> }) {
  const user = await requireUser();
  const lang = await getLang();
  const t = tr(lang);
  const { id } = await params;
  const { tab = "overview" } = await searchParams;
  const c = await db.query.courses.findFirst({ where: eq(schema.courses.id, id), with: { lessons: true, competencies: { with: { competency: true } } } });
  if (!c) notFound();
  const lessons = [...c.lessons].sort((a, b) => a.order - b.order);
  const e = await db.query.enrollments.findFirst({ where: and(eq(schema.enrollments.userId, user.id), eq(schema.enrollments.courseId, id)), with: { lessons: true, attempts: true } });
  const doneSet = new Set(e?.lessons.filter((l) => l.completedAt).map((l) => l.lessonId));
  const needPre = Boolean(e && c.pretestEnabled && e.pretestScore === null);
  const allLessons = lessons.length > 0 && lessons.every((l) => doneSet.has(l.id));
  const nextLesson = lessons.find((l) => !doneSet.has(l.id));
  const attemptsLeft = GAMIFICATION.postTestMaxAttempts - (e?.posttestAttempts ?? 0);
  const enrolled = await db.select({ n: schema.enrollments.id }).from(schema.enrollments).where(eq(schema.enrollments.courseId, id));
  const cta = !e ? null : e.status === "COMPLETED" ? { href: `/me/learning/certificate/${id}`, label: t("ดูใบประกาศ", "View Certificate") }
    : needPre ? { href: `/me/learning/course/${id}/test?type=PRE`, label: t("เริ่ม Pre-test", "Start Pre-test") }
    : nextLesson ? { href: `/me/learning/course/${id}/lesson/${nextLesson.id}`, label: e.progress ? t("เรียนต่อ", "Continue Learning") : t("เริ่มเรียน", "Start Learning") }
    : e.status !== "LOCKED" ? { href: `/me/learning/course/${id}/test?type=POST`, label: t("ทำ Post-test", "Take Post-test") } : null;

  const step = (icon: React.ReactNode, title: string, sub: string, state: "done" | "open" | "locked", href?: string) => {
    const inner = (
      <div className={`lesson-row ${state === "done" ? "done" : state === "locked" ? "locked" : ""}`}>
        {state === "done" ? <CheckCircle2 size={20} color="var(--green)" /> : state === "locked" ? <Lock size={18} color="#9aa3b2" /> : <Circle size={18} color="var(--primary)" />}
        {icon}<div className="grow"><b className="small">{title}</b><div className="xs muted">{sub}</div></div>
      </div>
    );
    return href && state !== "locked" ? <Link href={href}>{inner}</Link> : inner;
  };

  return (
    <>
      <PageHead crumbs={[{ label: t("การเรียนของฉัน", "My Learning"), href: "/me/learning" }, { label: c.title }]} title="" />
      <div className="card flush" style={{ display: "grid", gridTemplateColumns: "300px 1fr 230px" }}>
        <div style={{ background: `linear-gradient(135deg, ${c.coverColor}, #0a2a8f)`, minHeight: 200, display: "grid", placeItems: "center", color: "#fff" }}><PlayCircle size={56} style={{ opacity: 0.85 }} /></div>
        <div style={{ padding: 22 }}>
          <div className="row"><Badge tone="blue">{c.category}</Badge>{e && <StatusBadge status={e.status} lang={lang} />}</div>
          <h2 style={{ fontSize: 22, fontWeight: 800, margin: "10px 0 6px" }}>{lang === "th" && c.titleTh ? c.titleTh : c.title}</h2>
          <p className="muted small pre" style={{ display: "-webkit-box", WebkitLineClamp: 3, WebkitBoxOrient: "vertical", overflow: "hidden" }}>{c.description}</p>
          <div className="row small mt12"><span className="avatar sm">{(c.instructor ?? "1M").slice(0, 2)}</span><b>{c.instructor}</b><span className="muted">· {enrolled.length} {t("ผู้เรียน", "enrolled")}</span></div>
          <div className="row wrap mt12">{[[BookOpen, `${lessons.length} ${t("บทเรียน", "Lessons")}`], [Clock, `${Math.floor(c.durationMin / 60)}h ${c.durationMin % 60}m`], [Layers, c.difficulty], [Award, "Certificate"]].map(([I, l]) => { const Icon = I as typeof Award; return <span key={l as string} className="badge tone-gray" style={{ padding: "5px 10px" }}><Icon size={13} /> {l as string}</span>; })}</div>
        </div>
        <div style={{ padding: 22, borderLeft: "1px solid var(--line)", textAlign: "center" }} className="stack">
          <b>{t("ความคืบหน้า", "Your Progress")}</b>
          <div style={{ margin: "0 auto" }}><Ring value={e?.progress ?? 0} size={92} stroke={9} /></div>
          <span className="xs muted">{doneSet.size} / {lessons.length} {t("บทเรียน", "lessons completed")}</span>
          {!e ? <form action={enrollCourse}><input type="hidden" name="courseId" value={c.id} /><Submit className="btn btn-primary btn-block">{t("ลงทะเบียนเรียน", "Enroll Now")}</Submit></form>
            : cta && <Link href={cta.href} className="btn btn-primary btn-block">{cta.label}</Link>}
        </div>
      </div>
      {e?.status === "LOCKED" && <div className="alert alert-error"><Lock /> {t("Post-test ไม่ผ่านครบ 3 ครั้ง — คอร์สถูกล็อกและแจ้งหัวหน้าแล้ว กรุณาติดต่อหัวหน้าเพื่อปลดล็อก", "Post-test failed 3 times — the course is locked and your manager was notified. Ask your manager to unlock it.")}</div>}
      <Tabs active={tab} items={[{ key: "overview", label: "Overview", href: `/me/learning/course/${id}` }, { key: "curriculum", label: "Curriculum", href: `/me/learning/course/${id}?tab=curriculum` }]} />
      <div className="grid g-main">
        <div className="stack">
          {tab === "overview" && (
            <Card title={t("เกี่ยวกับคอร์ส", "About This Course")}>
              <p className="pre small">{c.description}</p>
              <div className="grid g4 mt16">{[[BookOpen, lessons.length, t("บทเรียน", "Total Lessons")], [Clock, `${c.durationMin}m`, t("ระยะเวลา", "Duration")], [Layers, c.difficulty, t("ระดับ", "Skill Level")], [Award, `${c.passingScore}%`, t("เกณฑ์ผ่าน Post-test", "Post-test pass mark")]].map(([I, v, l]) => { const Icon = I as typeof Award; return (
                <div key={l as string} className="stat-tile center"><Icon size={18} color="var(--primary)" /><b style={{ fontSize: 17 }}>{v as string}</b><span>{l as string}</span></div>
              ); })}</div>
            </Card>
          )}
          <Card title={t("ขั้นตอนการเรียน", "Course Curriculum")}>
            <div className="stack" style={{ gap: 8 }}>
              {c.pretestEnabled && step(<ClipboardCheck size={18} color="var(--purple)" />, "Pre-test", e?.pretestScore != null ? `${t("คะแนน", "Score")} ${e.pretestScore}%` : t("วัดความรู้ก่อนเรียน (ไม่มีผลต่อการผ่าน)", "Baseline check (does not affect passing)"), e?.pretestScore != null ? "done" : e ? "open" : "locked", `/me/learning/course/${id}/test?type=PRE`)}
              {lessons.map((l, i) => step(l.type === "VIDEO" ? <PlayCircle size={18} color="var(--primary)" /> : <FileText size={18} color="var(--orange)" />,
                `${i + 1}. ${l.title}`, `${l.type === "VIDEO" ? "Video" : "PDF"} · ${l.durationMin} min · Quiz ${GAMIFICATION.quizQuestionsPerLesson} ${t("ข้อ", "questions")}`,
                doneSet.has(l.id) ? "done" : !e || needPre ? "locked" : "open", `/me/learning/course/${id}/lesson/${l.id}`))}
              {step(<ClipboardCheck size={18} color="var(--green)" />, "Post-test", e?.status === "COMPLETED" ? `${t("ผ่าน", "Passed")} ${e.posttestBest}%` : t(`${GAMIFICATION.postTestQuestions} ข้อ สุ่มจากคลัง · เหลือ ${attemptsLeft} ครั้ง`, `${GAMIFICATION.postTestQuestions} random questions · ${attemptsLeft} attempt(s) left`),
                e?.status === "COMPLETED" ? "done" : allLessons && e?.status !== "LOCKED" ? "open" : "locked", `/me/learning/course/${id}/test?type=POST`)}
              {step(<Award size={18} color="var(--yellow)" />, "Certificate", t("ออกอัตโนมัติเมื่อผ่าน Post-test", "Issued automatically after passing"), e?.status === "COMPLETED" ? "done" : "locked", `/me/learning/certificate/${id}`)}
            </div>
          </Card>
        </div>
        <div className="stack">
          <Card title={t("คอร์สนี้ช่วยพัฒนา", "This Course Will Help You Improve")}>
            <div className="list">{c.competencies.map((cc) => <Link key={cc.competencyId} href={`/me/profile/${cc.competencyId}`} className="pill">{cc.competency.nameEn}</Link>)}</div>
          </Card>
          <Card title={t("แต้มที่จะได้รับ", "Points you can earn")}>
            <div className="stack small" style={{ gap: 6 }}>
              <div className="row between"><span>Quiz ({t("ต่อบท", "per lesson")})</span><b>≤ {GAMIFICATION.quizLessonCap} pts</b></div>
              <div className="row between"><span>Post-test ({t("ครั้งที่", "attempt")} 1/2/3)</span><b>30 / 20 / 10</b></div>
              <div className="row between"><span>{t("เรียนจบคอร์ส", "Course completion")}</span><b>100 pts</b></div>
              <div className="xs muted">{t("สูงสุด 500 แต้ม/วัน · แต้มหมดอายุใน 1 ปี", "Max 500 pts/day · points expire after 1 year")}</div>
            </div>
          </Card>
        </div>
      </div>
    </>
  );
}
