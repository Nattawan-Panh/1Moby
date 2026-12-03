import Link from "next/link";
import { eq } from "drizzle-orm";
import { BookOpen, CheckCircle2, Clock, Award, ChevronRight, Route } from "lucide-react";
import { db, schema } from "@/db";
import { getLang, requireUser } from "@/lib/session";
import { tr } from "@/lib/i18n";
import { myEnrollments } from "@/lib/queries";
import { recommendForUser } from "@/lib/services/recommend";
import { enrollCourse } from "../actions";
import { Card, Bar, Badge, StatusBadge, Tabs, Empty, daysUntil, fmtDate } from "@/components/ui";
import { Submit } from "@/components/client";

export default async function MyLearning({ searchParams }: { searchParams: Promise<{ tab?: string }> }) {
  const user = await requireUser();
  const lang = await getLang();
  const t = tr(lang);
  const { tab = "mine" } = await searchParams;
  const ens = await myEnrollments(user.id);
  const active = ens.filter((e) => e.status === "IN_PROGRESS" || e.status === "ENROLLED" || e.status === "LOCKED");
  const done = ens.filter((e) => e.status === "COMPLETED");
  const certs = await db.query.certificates.findMany({ where: eq(schema.certificates.userId, user.id), with: { course: true } });
  const recs = (await recommendForUser(user.id)).flatMap((r) => r.courses.map((c) => ({ ...c, competency: r.competency, gap: r.gap })));
  const enrolledIds = new Set(ens.map((e) => e.courseId));
  const recNew = recs.filter((c, i, arr) => !enrolledIds.has(c.id) && arr.findIndex((x) => x.id === c.id) === i);
  const paths = await db.query.learningPaths.findMany({ with: { courses: { with: { course: true } } } });
  const myPaths = paths.filter((p) => p.audience === "ALL" || p.audience.split(",").includes(user.level));
  const minutesLeft = (e: (typeof ens)[number]) => Math.round(e.course.durationMin * (1 - e.progress / 100));
  const learnedMin = ens.reduce((a, e) => a + Math.round((e.course.durationMin * e.progress) / 100), 0);
  const deadlines = active.filter((e) => e.dueDate).sort((a, b) => a.dueDate!.getTime() - b.dueDate!.getTime()).slice(0, 3);
  const typeTag = (cat: string) => cat === "Software Engineering" ? <Badge tone="blue">Technical Skill</Badge> : cat === "Leadership" ? <Badge tone="teal">Leadership</Badge> : <Badge tone="purple">Core Competency</Badge>;

  const tabs = [
    { key: "mine", label: t("การเรียนของฉัน", "My Learning"), href: "/me/learning" },
    { key: "all", label: t("คอร์สทั้งหมด", "All Courses"), href: "/me/learning/catalog" },
    { key: "paths", label: "Learning Paths", href: "/me/learning?tab=paths" },
    { key: "rec", label: t("แนะนำสำหรับคุณ", "Recommended for You"), href: "/me/learning?tab=rec", count: recNew.length },
    { key: "done", label: t("เรียนจบแล้ว", "Completed"), href: "/me/learning?tab=done", count: done.length },
  ];

  const side = (
    <div className="stack">
      <Card title={t("สรุปการเรียน", "Learning Summary")}>
        <div className="stack" style={{ gap: 10 }}>
          {[[BookOpen, t("คอร์สที่กำลังเรียน", "Courses in Progress"), active.length, "blue"], [CheckCircle2, t("เรียนจบแล้ว", "Completed Courses"), done.length, "green"],
            [Clock, t("เวลาเรียน", "Learning Time"), `${Math.floor(learnedMin / 60)}h ${learnedMin % 60}m`, "orange"], [Award, t("ใบประกาศ", "Certificates Earned"), certs.length, "purple"]].map(([I, l, v, tone]) => {
            const Icon = I as typeof Award;
            return <div key={l as string} className="row small"><span className={`icon-tile tone-${tone}`} style={{ width: 28, height: 28, borderRadius: 8 }}><Icon size={15} /></span><span className="grow">{l as string}</span><b>{v as string}</b></div>;
          })}
        </div>
      </Card>
      <Card title={t("ใกล้ครบกำหนด", "Upcoming Deadlines")}>
        {deadlines.length ? <div className="list">{deadlines.map((e) => { const d = daysUntil(e.dueDate)!; return (
          <Link key={e.id} href={`/me/learning/course/${e.courseId}`} className="list-item" style={d <= 7 ? { background: "var(--orange-50)", borderColor: "#ffd9c4" } : undefined}>
            <div className="grow"><b className="small">{e.course.title}</b><div className="xs" style={{ color: d <= 7 ? "var(--orange)" : "var(--muted)" }}>{t(`ครบกำหนดใน ${d} วัน`, `Due in ${d} days`)}</div></div><span className="link">{e.progress ? t("เรียนต่อ", "Continue") : t("เริ่ม", "Start")} ›</span>
          </Link>); })}</div> : <p className="muted small">–</p>}
      </Card>
      <Card title={t("แนะนำสำหรับคุณ", "Recommended for You")} action={<Link href="/me/learning?tab=rec" className="link">{t("ดูทั้งหมด", "View All")}</Link>}>
        <div className="list">{recNew.slice(0, 3).map((c) => (
          <Link key={c.id} href={`/me/learning/course/${c.id}`} className="list-item"><span className="icon-tile tone-purple" style={{ width: 34, height: 34 }}><BookOpen size={16} /></span>
            <div className="grow"><b className="small">{c.title}</b><div className="xs" style={{ color: "var(--red)" }}>Gap {c.gap} · {c.competency}</div></div><ChevronRight size={16} /></Link>
        ))}{!recNew.length && <p className="muted small">{t("ไม่มีคอร์สแนะนำใหม่", "No new recommendations")}</p>}</div>
      </Card>
    </div>
  );

  return (
    <>
      <Tabs active={tab} items={tabs} />
      {tab === "mine" && (
        <div className="grid g-main">
          <div className="stack">
            <Card title={t("เรียนต่อ", "Continue Learning")}>
              {active.length ? <div className="grid g3">{active.slice(0, 3).map((e) => (
                <div key={e.id} className="card course-card" style={{ boxShadow: "none" }}>
                  <div className="course-cover" style={{ background: `linear-gradient(135deg, ${e.course.coverColor}, #0a2a8f)` }}><StatusBadge status={e.status} lang={lang} /><BookOpen size={28} style={{ opacity: 0.4, alignSelf: "flex-end" }} /></div>
                  <div className="course-body">
                    <b>{e.course.title}</b>{typeTag(e.course.category)}
                    <div className="row between xs muted"><span>{Math.floor(minutesLeft(e) / 60)}h {minutesLeft(e) % 60}m {t("เหลือ", "left")}</span><b style={{ color: "var(--primary)" }}>{e.progress}%</b></div>
                    <Bar value={e.progress} />
                    <div className="row between"><span className="xs" style={{ color: "var(--orange)" }}>{e.dueDate ? t(`ครบกำหนดใน ${daysUntil(e.dueDate)} วัน`, `Due in ${daysUntil(e.dueDate)} days`) : ""}</span>
                      <Link href={`/me/learning/course/${e.courseId}`} className="btn btn-primary btn-sm">{e.progress ? t("เรียนต่อ", "Continue") : t("เริ่ม", "Start")}</Link></div>
                  </div>
                </div>
              ))}</div> : <Empty title={t("ยังไม่มีคอร์สที่กำลังเรียน", "No active courses")}><Link href="/me/learning/catalog" className="link">{t("ดูคอร์สทั้งหมด", "Browse courses")} →</Link></Empty>}
            </Card>
            <Card title={t("คอร์สของฉัน", "My Courses")}>
              <div className="table-wrap"><table className="t">
                <thead><tr><th>{t("คอร์ส", "Course")}</th><th>{t("ประเภท", "Type")}</th><th style={{ width: 160 }}>{t("ความคืบหน้า", "Progress")}</th><th>{t("สถานะ", "Status")}</th><th>Pre / Post</th><th>{t("ที่มา", "Source")}</th></tr></thead>
                <tbody>{ens.map((e) => (
                  <tr key={e.id}><td><Link href={`/me/learning/course/${e.courseId}`} className="row"><span style={{ width: 26, height: 26, borderRadius: 6, background: e.course.coverColor, display: "inline-block" }} /><b>{e.course.title}</b></Link></td>
                    <td>{typeTag(e.course.category)}</td><td><div className="xs bold" style={{ color: e.progress === 100 ? "var(--green)" : "var(--primary)" }}>{e.progress}%</div><Bar value={e.progress} tone={e.progress === 100 ? "green" : ""} /></td>
                    <td><StatusBadge status={e.status} lang={lang} /></td><td className="small">{e.pretestScore ?? "–"}% / {e.posttestBest ?? "–"}%</td><td><Badge tone="gray">{e.source}</Badge></td></tr>
                ))}</tbody>
              </table></div>
              {!ens.length && <Empty title={t("ยังไม่มีคอร์ส", "No courses")} />}
            </Card>
          </div>
          {side}
        </div>
      )}
      {tab === "paths" && (
        <div className="stack">{myPaths.map((p) => {
          const items = [...p.courses].sort((a, b) => a.order - b.order);
          const doneN = items.filter((i) => done.some((d) => d.courseId === i.courseId)).length;
          return (
            <Card key={p.id} title={<b className="row" style={{ gap: 6 }}><Route size={16} color="var(--primary)" /> {p.title}</b>} action={<span className="pill">{doneN}/{items.length} {t("คอร์ส", "courses")}</span>} sub={p.description}>
              <div className="row" style={{ gap: 0, alignItems: "stretch", overflowX: "auto" }}>
                {items.map((i, idx) => { const st = ens.find((e) => e.courseId === i.courseId); return (
                  <div key={i.courseId} className="row" style={{ gap: 0 }}>
                    <Link href={`/me/learning/course/${i.courseId}`} className="stat-tile" style={{ width: 190, borderColor: st?.status === "COMPLETED" ? "#bfe8cd" : undefined, background: st?.status === "COMPLETED" ? "var(--green-50)" : undefined }}>
                      <span className="xs muted">Step {idx + 1}</span><div className="small bold">{i.course.title}</div>
                      <div className="mt8"><Bar value={st?.progress ?? 0} tone={st?.status === "COMPLETED" ? "green" : ""} /></div>
                    </Link>
                    {idx < items.length - 1 && <ChevronRight size={18} color="#b5bdca" style={{ margin: "0 4px" }} />}
                  </div>
                ); })}
                {p.description.includes("project") && <><ChevronRight size={18} color="#b5bdca" style={{ margin: "auto 4px" }} /><Link href="/me/idp" className="stat-tile" style={{ width: 170, borderStyle: "dashed" }}><span className="xs muted">Final</span><div className="small bold">{t("โปรเจกต์ใน IDP (OJT)", "IDP Project (OJT)")}</div></Link></>}
              </div>
            </Card>
          );
        })}</div>
      )}
      {tab === "rec" && (
        <Card title={t("คอร์สแนะนำจาก Gap Analysis", "Recommended from your Gap Analysis")}>
          {recNew.length ? <div className="grid g3">{recNew.map((c) => (
            <div key={c.id} className="card course-card">
              <div className="course-cover" style={{ background: "linear-gradient(135deg,#7c3aed,#0a3fc4)" }}><span className="xs">{c.competency}</span><b>{c.title}</b></div>
              <div className="course-body"><span className="xs" style={{ color: "var(--red)" }}>Gap {c.gap}</span><span className="xs muted">{c.durationMin} min</span>
                <form action={enrollCourse}><input type="hidden" name="courseId" value={c.id} /><input type="hidden" name="source" value="RECOMMENDED" /><Submit className="btn btn-primary btn-sm btn-block">{t("ลงทะเบียน", "Enroll")}</Submit></form></div>
            </div>
          ))}</div> : <Empty title={t("ไม่มีคอร์สแนะนำใหม่", "No new recommendations")} />}
        </Card>
      )}
      {tab === "done" && (
        <Card title={t("คอร์สที่เรียนจบและใบประกาศ", "Completed courses & certificates")}>
          {done.length ? <table className="t"><thead><tr><th>{t("คอร์ส", "Course")}</th><th>{t("วันที่จบ", "Completed")}</th><th>Pre-test</th><th>Post-test</th><th>{t("ใบประกาศ", "Certificate")}</th></tr></thead>
            <tbody>{done.map((e) => (
              <tr key={e.id}><td><b>{e.course.title}</b></td><td>{fmtDate(e.completedAt, lang)}</td><td>{e.pretestScore ?? "–"}%</td><td><b style={{ color: "var(--green)" }}>{e.posttestBest ?? "–"}%</b> <span className="xs muted">({e.posttestAttempts} {t("ครั้ง", "attempt(s)")})</span></td>
                <td>{certs.some((c) => c.courseId === e.courseId) ? <Link href={`/me/learning/certificate/${e.courseId}`} className="btn btn-soft btn-sm"><Award /> {t("ดูใบประกาศ", "View")}</Link> : "–"}</td></tr>
            ))}</tbody></table> : <Empty title={t("ยังไม่มีคอร์สที่เรียนจบ", "No completed courses")} />}
        </Card>
      )}
    </>
  );
}
