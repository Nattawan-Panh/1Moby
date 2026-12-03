import Link from "next/link";
import { desc, eq } from "drizzle-orm";
import { Plus, Download } from "lucide-react";
import { db, schema } from "@/db";
import { getLang, requireRole } from "@/lib/session";
import { tr } from "@/lib/i18n";
import { savePath, deletePath, revokeCertificate } from "../actions";
import { unlockCourse } from "@/app/team/actions";
import { Card, Kpi, Tabs, Badge, Bar, StatusBadge, fullName, fmtDate, Empty } from "@/components/ui";
import { Modal, Submit } from "@/components/client";
import { LEVELS } from "@/lib/constants";

export default async function AdminLms({ searchParams }: { searchParams: Promise<{ tab?: string }> }) {
  await requireRole("ADMIN");
  const lang = await getLang();
  const t = tr(lang);
  const { tab = "courses" } = await searchParams;
  const courses = await db.query.courses.findMany({ with: { lessons: true, questions: true, competencies: { with: { competency: true } }, enrollments: true }, orderBy: (c, { asc }) => [asc(c.code)] });
  const paths = await db.query.learningPaths.findMany({ with: { courses: { with: { course: true } } } });
  const certs = await db.query.certificates.findMany({ with: { user: true, course: true }, orderBy: [desc(schema.certificates.issuedAt)] });
  const ens = await db.query.enrollments.findMany({ with: { user: true, course: true } });
  const pathForm = (p?: (typeof paths)[number]) => (
    <form action={savePath} className="form">
      {p && <input type="hidden" name="id" value={p.id} />}
      <div className="field"><label>{t("ชื่อ", "Title")}</label><input className="input" name="title" required defaultValue={p?.title} /></div>
      <div className="field"><label>{t("คำอธิบาย", "Description")}</label><textarea className="textarea" name="description" defaultValue={p?.description} /></div>
      <div className="field"><label>{t("กลุ่มเป้าหมาย (ไม่เลือก = ทุกคน)", "Audience (none = everyone)")}</label><div className="row wrap">{LEVELS.map((l) => <label key={l.code} className="check xs"><input type="checkbox" name="audience" value={l.code} defaultChecked={p?.audience.split(",").includes(l.code)} /> {l.en}</label>)}</div></div>
      <div className="field"><label>{t("คอร์สใน Path — ใส่ลำดับ (เว้นว่าง = ไม่รวม)", "Courses — enter order (blank = not included)")}</label>
        <div className="grid g2">{courses.map((c) => <label key={c.id} className="row xs"><input className="input sm" style={{ width: 56 }} type="number" min={1} name={`order_${c.id}`} defaultValue={p?.courses.find((x) => x.courseId === c.id)?.order ?? ""} /> {c.title}</label>)}</div></div>
      <Submit>{t("บันทึก", "Save")}</Submit>
    </form>
  );
  return (
    <>
      <div className="grid g4">
        <Kpi label={t("คอร์สที่เปิด", "Published courses")} value={courses.filter((c) => c.published).length} hint={`${courses.length} total`} />
        <Kpi label={t("ลงทะเบียน", "Enrollments")} value={ens.length} />
        <Kpi label={t("เรียนจบ", "Completions")} value={ens.filter((e) => e.status === "COMPLETED").length} tone="green" />
        <Kpi label={t("ใบประกาศ", "Certificates")} value={certs.length} tone="yellow" />
      </div>
      <Card>
        <Tabs active={tab} items={[{ key: "courses", label: t("คอร์สและเนื้อหา", "Courses & Content"), href: "/admin/lms" }, { key: "paths", label: "Learning Paths", href: "/admin/lms?tab=paths" }, { key: "progress", label: t("ความคืบหน้าการเรียน", "Learning Progress"), href: "/admin/lms?tab=progress" }, { key: "certificates", label: t("ใบประกาศ", "Certificates"), href: "/admin/lms?tab=certificates" }]} />
        <div className="mt12">
          {tab === "courses" && <>
            <div className="row end"><Link href="/admin/lms/courses/new" className="btn btn-primary"><Plus /> {t("สร้างคอร์ส", "Create course")}</Link></div>
            <table className="t mt12"><thead><tr><th>Code</th><th>{t("คอร์ส", "Course")}</th><th>{t("Competency ที่ map", "Mapped competencies")}</th><th className="center">{t("บท", "Lessons")}</th><th className="center">Quiz / Test</th><th className="center">{t("ผู้เรียน", "Learners")}</th><th>Status</th><th /></tr></thead>
              <tbody>{courses.map((c) => (
                <tr key={c.id}><td className="small">{c.code}</td><td><b>{c.title}</b><div className="xs muted">{c.category} · {c.durationMin} min · ID {c.id.slice(0, 8)}</div></td>
                  <td><div className="row wrap">{c.competencies.map((x) => <Badge key={x.competencyId} tone="blue">{x.competency.nameEn}</Badge>)}{!c.competencies.length && <Badge tone="red">{t("ยังไม่ map", "Not mapped")}</Badge>}</div></td>
                  <td className="center">{c.lessons.length}</td><td className="center">{c.questions.filter((q) => q.kind === "QUIZ").length} / {c.questions.filter((q) => q.kind === "TEST").length}</td><td className="center">{c.enrollments.length}</td>
                  <td><Badge tone={c.published ? "green" : "gray"}>{c.published ? "Published" : "Draft"}</Badge></td><td><Link href={`/admin/lms/courses/${c.id}`} className="btn btn-outline btn-sm">{t("จัดการ", "Manage")}</Link></td></tr>
              ))}</tbody></table>
          </>}
          {tab === "paths" && <>
            <div className="row end"><Modal trigger={<><Plus /> {t("สร้าง Learning Path", "New Learning Path")}</>} title="Learning Path" wide>{pathForm()}</Modal></div>
            <div className="stack mt12">{paths.map((p) => (
              <Card key={p.id} title={p.title} sub={`${p.description} · ${p.audience === "ALL" ? t("ทุกคน", "Everyone") : p.audience}`} action={<div className="row"><Modal trigger={t("แก้ไข", "Edit")} triggerClass="btn btn-outline btn-sm" title={p.title} wide>{pathForm(p)}</Modal><form action={deletePath}><input type="hidden" name="id" value={p.id} /><Submit className="btn btn-danger btn-sm" confirm="Delete?">{t("ลบ", "Delete")}</Submit></form></div>}>
                <div className="row wrap">{[...p.courses].sort((a, b) => a.order - b.order).map((c, i) => <span key={c.courseId} className="pill">{i + 1}. {c.course.title}</span>)}</div>
              </Card>
            ))}</div>
          </>}
          {tab === "progress" && <>
            <div className="row end"><a href="/api/export?type=learning" className="btn btn-outline btn-sm"><Download /> Export</a></div>
            <table className="t mt12"><thead><tr><th>{t("พนักงาน", "Employee")}</th><th>{t("คอร์ส", "Course")}</th><th>{t("ที่มา", "Source")}</th><th style={{ width: 150 }}>{t("ความคืบหน้า", "Progress")}</th><th>Pre / Post</th><th>Status</th><th /></tr></thead>
              <tbody>{ens.sort((a, b) => (a.status === "LOCKED" ? -1 : 1) - (b.status === "LOCKED" ? -1 : 1)).map((e) => (
                <tr key={e.id}><td><b className="small">{fullName(e.user)}</b></td><td className="small">{e.course.title}</td><td><Badge tone="gray">{e.source}</Badge></td><td><Bar value={e.progress} /><span className="xs muted">{e.progress}%</span></td>
                  <td className="small">{e.pretestScore ?? "–"}% / {e.posttestBest ?? "–"}% ({e.posttestAttempts})</td><td><StatusBadge status={e.status} lang={lang} /></td>
                  <td>{e.status === "LOCKED" && <form action={unlockCourse}><input type="hidden" name="enrollmentId" value={e.id} /><input type="hidden" name="return" value="/admin/lms?tab=progress" /><Submit className="btn btn-primary btn-sm">{t("ปลดล็อก", "Unlock")}</Submit></form>}</td></tr>
              ))}</tbody></table>
          </>}
          {tab === "certificates" && (certs.length ? <table className="t"><thead><tr><th>Certificate ID</th><th>{t("พนักงาน", "Employee")}</th><th>{t("คอร์ส", "Course")}</th><th>{t("วันที่ออก", "Issued")}</th><th /></tr></thead>
            <tbody>{certs.map((c) => <tr key={c.id}><td className="small">{c.code}</td><td><b className="small">{fullName(c.user)}</b></td><td className="small">{c.course.title}</td><td className="small">{fmtDate(c.issuedAt, lang)}</td>
              <td><form action={revokeCertificate}><input type="hidden" name="id" value={c.id} /><Submit className="btn btn-danger btn-sm" confirm={t("เพิกถอนใบประกาศ?", "Revoke certificate?")}>{t("เพิกถอน", "Revoke")}</Submit></form></td></tr>)}</tbody></table> : <Empty title="–" />)}
        </div>
      </Card>
    </>
  );
}
