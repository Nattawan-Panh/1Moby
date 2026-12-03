import Link from "next/link";
import { notFound } from "next/navigation";
import { eq } from "drizzle-orm";
import { Paperclip, Trash2, Link2, BookOpen } from "lucide-react";
import { db, schema } from "@/db";
import { canView, getLang, requireUser } from "@/lib/session";
import { tr } from "@/lib/i18n";
import { saveActivity, deleteActivity, updateActivityProgress, uploadEvidence, deleteGoal } from "../../actions";
import { Card, PageHead, StatusBadge, Bar, Badge, fmtDate, Empty, GroupTag, Ring } from "@/components/ui";
import { Modal, Submit } from "@/components/client";
import { ACTIVITY_TYPES } from "@/lib/constants";

export default async function GoalDetail({ params }: { params: Promise<{ goalId: string }> }) {
  const user = await requireUser();
  const lang = await getLang();
  const t = tr(lang);
  const { goalId } = await params;
  const g = await db.query.idpGoals.findFirst({
    where: eq(schema.idpGoals.id, goalId),
    with: { idp: true, competency: true, activities: { with: { course: true, evidence: { with: { file: { columns: { id: true, name: true, size: true } } } } } } },
  });
  if (!g || !(await canView(user, g.idp.userId))) notFound();
  const own = g.idp.userId === user.id;
  const courses = await db.query.courses.findMany({ where: eq(schema.courses.published, true), orderBy: (c, { asc }) => [asc(c.title)] });
  const progress = g.activities.length ? Math.round(g.activities.reduce((a, x) => a + x.progress, 0) / g.activities.length) : 0;

  const activityForm = (a?: (typeof g.activities)[number]) => (
    <form action={saveActivity} className="form">
      <input type="hidden" name="goalId" value={g.id} />
      {a && <input type="hidden" name="activityId" value={a.id} />}
      <div className="field"><label>{t("ประเภทกิจกรรม", "Activity type")}</label>
        <select className="select" name="type" defaultValue={a?.type ?? "ONLINE_COURSE"}>{ACTIVITY_TYPES.map((x) => <option key={x.code} value={x.code}>{lang === "th" ? x.th : x.en}</option>)}</select></div>
      <div className="field"><label>{t("คอร์สใน LMS (สำหรับ Online Course)", "LMS course (for Online Course)")}</label>
        <select className="select" name="courseId" defaultValue={a?.courseId ?? ""}><option value="">—</option>{courses.map((c) => <option key={c.id} value={c.id}>{c.title}</option>)}</select>
        <span className="help">{t("ความคืบหน้าจะอัปเดตอัตโนมัติเมื่อเรียนใน LMS", "Progress updates automatically from the LMS")}</span></div>
      <div className="field"><label>{t("ชื่อกิจกรรม", "Title")}</label><input className="input" name="title" defaultValue={a?.title ?? ""} placeholder={t("เช่น Coaching กับหัวหน้า 2 ครั้ง", "e.g. 2 coaching sessions with manager")} /></div>
      <div className="field"><label>{t("กำหนดเสร็จ", "Due date")}</label><input className="input" type="date" name="dueDate" defaultValue={(a?.dueDate ?? g.dueDate).toISOString().slice(0, 10)} /></div>
      <div className="field"><label>{t("หมายเหตุ", "Note")}</label><textarea className="textarea" name="note" defaultValue={a?.note ?? ""} /></div>
      <Submit>{t("บันทึก", "Save")}</Submit>
    </form>
  );

  return (
    <>
      <PageHead crumbs={[{ label: "IDP", href: own ? "/me/idp" : `/team/idp/${g.idp.userId}` }, { label: g.title }]}
        title={g.title} sub={g.description ?? undefined}
        actions={own ? <>
          <Modal trigger={t("เพิ่มกิจกรรม", "Add Activity")} title={t("เพิ่มกิจกรรมพัฒนา", "Add development activity")}>{activityForm()}</Modal>
          <form action={deleteGoal}><input type="hidden" name="goalId" value={g.id} /><Submit className="btn btn-danger" confirm={t("ลบเป้าหมายนี้?", "Delete this goal?")}><Trash2 /></Submit></form>
        </> : undefined} />
      <div className="grid g4">
        <div className="card row" style={{ gap: 14 }}><Ring value={progress} size={70} /><div><div className="xs muted bold">PROGRESS</div><StatusBadge status={g.status} lang={lang} /></div></div>
        <div className="card kpi"><div className="label">{t("สมรรถนะ", "Competency")}</div><div className="value" style={{ fontSize: 17 }}>{g.competency?.nameEn ?? "–"}</div>{g.competency && <GroupTag group={g.competency.group} />}</div>
        <div className="card kpi"><div className="label">{t("ระดับ", "Level")}</div><div className="value">{g.currentLevel ?? "–"} → {g.targetLevel ?? "–"}</div><div className="hint">{t("ปัจจุบัน → เป้าหมาย", "Current → Target")}</div></div>
        <div className="card kpi"><div className="label">Timeline</div><div className="value" style={{ fontSize: 16 }}>{fmtDate(g.startDate, lang)}</div><div className="hint">→ {fmtDate(g.dueDate, lang)}</div></div>
      </div>
      <Card title={t("กิจกรรมพัฒนา", "Development Activities")}>
        {g.activities.length ? (
          <div className="stack">
            {g.activities.map((a) => (
              <div key={a.id} className="list-item" style={{ alignItems: "flex-start", flexDirection: "column", gap: 10 }}>
                <div className="row" style={{ width: "100%" }}>
                  <span className="icon-tile tone-blue" style={{ width: 38, height: 38 }}><BookOpen size={18} /></span>
                  <div className="grow"><b>{a.title}</b><div className="xs muted">{ACTIVITY_TYPES.find((x) => x.code === a.type)?.[lang === "th" ? "th" : "en"]} · {t("กำหนด", "Due")} {fmtDate(a.dueDate, lang)}{a.note ? ` · ${a.note}` : ""}</div></div>
                  <StatusBadge status={a.status} lang={lang} />
                  {own && <Modal trigger={t("แก้ไข", "Edit")} triggerClass="btn btn-outline btn-sm" title={t("แก้ไขกิจกรรม", "Edit activity")}>{activityForm(a)}</Modal>}
                  {own && <form action={deleteActivity}><input type="hidden" name="goalId" value={g.id} /><input type="hidden" name="activityId" value={a.id} /><Submit className="btn btn-ghost btn-sm" confirm={t("ลบกิจกรรมนี้?", "Remove this activity?")}><Trash2 /></Submit></form>}
                </div>
                <div className="row" style={{ width: "100%" }}><div className="grow"><Bar value={a.progress} thick /></div><b className="small">{a.progress}%</b></div>
                <div className="row wrap" style={{ width: "100%" }}>
                  {a.courseId ? <Link href={`/me/learning/course/${a.courseId}`} className="btn btn-soft btn-sm">{t("ไปที่คอร์ส", "Open course")} →</Link> : own && (
                    <form action={updateActivityProgress} className="row">
                      <input type="hidden" name="goalId" value={g.id} /><input type="hidden" name="activityId" value={a.id} />
                      <select name="progress" className="select sm" defaultValue={String(a.progress)}>{[0, 25, 50, 75, 100].map((p) => <option key={p} value={p}>{p}%</option>)}</select>
                      <Submit className="btn btn-outline btn-sm">{t("อัปเดต", "Update")}</Submit>
                    </form>
                  )}
                  {own && (
                    <Modal trigger={<><Paperclip /> {t("แนบหลักฐาน", "Attach evidence")}</>} triggerClass="btn btn-outline btn-sm" title={t("แนบหลักฐานการเรียนรู้", "Upload learning evidence")}>
                      <form action={uploadEvidence} className="form">
                        <input type="hidden" name="goalId" value={g.id} /><input type="hidden" name="activityId" value={a.id} />
                        <div className="field"><label>{t("ไฟล์ (PDF/รูปภาพ ไม่เกิน 8MB)", "File (PDF/image, max 8MB)")}</label><input className="input" type="file" name="file" accept=".pdf,image/*,.docx,.pptx,.xlsx" /></div>
                        <div className="field"><label>{t("หรือลิงก์", "or link")}</label><input className="input" name="url" type="url" placeholder="https://" /></div>
                        <div className="field"><label>{t("คำอธิบาย", "Description")}</label><textarea className="textarea" name="note" /></div>
                        <Submit>{t("ส่งหลักฐาน", "Submit evidence")}</Submit>
                      </form>
                    </Modal>
                  )}
                  {a.evidence.map((e) => (
                    <span key={e.id} className="row xs" style={{ gap: 6, border: "1px solid var(--line)", borderRadius: 8, padding: "4px 8px", background: "#fff" }}>
                      {e.file ? <a href={`/api/files/${e.file.id}`} target="_blank" className="link"><Paperclip size={12} /> {e.file.name}</a> : <a href={e.url!} target="_blank" className="link"><Link2 size={12} /> Link</a>}
                      <StatusBadge status={e.status} lang={lang} />{e.reviewNote && <span className="muted">“{e.reviewNote}”</span>}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : <Empty title={t("ยังไม่มีกิจกรรม", "No activities yet")}>{own && t("เพิ่มกิจกรรม เช่น Online Course, Coaching, OJT", "Add activities such as Online Course, Coaching, OJT")}</Empty>}
      </Card>
      {!own && <div className="alert alert-info">{t("มุมมองหัวหน้า: ตรวจหลักฐานได้ที่หน้า Team IDP", "Manager view: review evidence from the Team IDP page.")} <Badge tone="blue">Read-only</Badge></div>}
    </>
  );
}
