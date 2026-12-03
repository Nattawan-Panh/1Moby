import Link from "next/link";
import { notFound } from "next/navigation";
import { eq } from "drizzle-orm";
import { db, schema } from "@/db";
import { getLang, requireRole } from "@/lib/session";
import { tr } from "@/lib/i18n";
import { saveCycle, assignCycle, setCycleStatus, sendCycleReminders } from "../../actions";
import { Card, PageHead, StatusBadge, Kpi, Person, fullName, fmtDate, num, Tabs } from "@/components/ui";
import { Submit } from "@/components/client";
import { LEVELS, levelLabel } from "@/lib/constants";

const d = (x?: Date) => (x ? x.toISOString().slice(0, 10) : "");
export default async function CycleDetail({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ f?: string }> }) {
  await requireRole("ADMIN");
  const lang = await getLang();
  const t = tr(lang);
  const { id } = await params;
  const { f = "all" } = await searchParams;
  const isNew = id === "new";
  const c = isNew ? undefined : await db.query.cycles.findFirst({ where: eq(schema.cycles.id, id) });
  if (!isNew && !c) notFound();
  const list = c ? await db.query.assessments.findMany({ where: eq(schema.assessments.cycleId, c.id), with: { employee: true } }) : [];
  const users = await db.query.users.findMany({ where: eq(schema.users.active, true), orderBy: (u, { asc }) => [asc(u.firstName)] });
  const mgrName = (mid: string | null) => { const u = users.find((x) => x.id === mid); return u ? fullName(u) : "–"; };
  const depts = [...new Set(users.map((u) => u.department))];
  const cnt = (s: string[]) => list.filter((a) => s.includes(a.status)).length;
  const filtered = f === "self" ? list.filter((a) => ["NOT_STARTED", "SELF_IN_PROGRESS"].includes(a.status)) : f === "mgr" ? list.filter((a) => ["SELF_SUBMITTED", "MANAGER_IN_PROGRESS"].includes(a.status)) : f === "done" ? list.filter((a) => a.status === "COMPLETED") : list;
  const now = new Date();
  return (
    <>
      <PageHead crumbs={[{ label: t("รอบการประเมิน", "Assessment"), href: "/admin/cycles" }, { label: c?.name ?? t("สร้างใหม่", "New") }]} title={c?.name ?? t("สร้างรอบประเมิน", "Create Assessment Cycle")}
        actions={c && <>
          <StatusBadge status={c.status} lang={lang} />
          {c.status !== "ACTIVE" && <form action={setCycleStatus}><input type="hidden" name="id" value={c.id} /><input type="hidden" name="status" value="ACTIVE" /><Submit className="btn btn-success btn-sm" confirm={t("เปิดรอบนี้? รอบอื่นที่เปิดอยู่จะถูกปิด", "Activate? Any other active cycle will be closed.")}>{t("เปิดรอบ", "Activate")}</Submit></form>}
          {c.status === "ACTIVE" && <form action={setCycleStatus}><input type="hidden" name="id" value={c.id} /><input type="hidden" name="status" value="CLOSED" /><Submit className="btn btn-danger btn-sm" confirm={t("ปิดรอบประเมิน?", "Close this cycle?")}>{t("ปิดรอบ", "Close")}</Submit></form>}
          {c.status === "ACTIVE" && <form action={sendCycleReminders}><input type="hidden" name="id" value={c.id} /><Submit className="btn btn-outline btn-sm">{t("ส่งเตือนทันที", "Send reminders now")}</Submit></form>}
          <a href={`/api/export?type=assessment&cycle=${c.id}`} className="btn btn-outline btn-sm">Export</a>
        </>} />
      <div className={c ? "grid g-60" : ""}>
        <Card title={t("ตั้งค่ารอบ", "Cycle settings")}>
          <form action={saveCycle} className="form">
            {c && <input type="hidden" name="id" value={c.id} />}
            <div className="field"><label>{t("ชื่อรอบ", "Name")}</label><input className="input" name="name" required defaultValue={c?.name ?? `Assessment ${now.getFullYear() + 1}`} /></div>
            <div className="field"><label>{t("คำอธิบาย", "Description")}</label><input className="input" name="description" defaultValue={c?.description ?? ""} /></div>
            <div className="grid g2">
              <div className="field"><label>{t("เริ่ม", "Start")}</label><input className="input" type="date" name="startDate" required defaultValue={d(c?.startDate)} /></div>
              <div className="field"><label>{t("สิ้นสุด", "End")}</label><input className="input" type="date" name="endDate" required defaultValue={d(c?.endDate)} /></div>
              <div className="field"><label>{t("กำหนดประเมินตนเอง", "Self-assessment due")}</label><input className="input" type="date" name="selfDueDate" required defaultValue={d(c?.selfDueDate)} /></div>
              <div className="field"><label>{t("กำหนดหัวหน้าประเมิน", "Manager evaluation due")}</label><input className="input" type="date" name="managerDueDate" required defaultValue={d(c?.managerDueDate)} /></div>
            </div>
            <Submit>{t("บันทึก", "Save")}</Submit>
          </form>
        </Card>
        {c && (
          <Card title={t("มอบหมายผู้ถูกประเมิน", "Assign assessments")} sub={t("Admin มอบหมายการประเมินเท่านั้น — IDP และคอร์สจะถูกแนะนำโดยระบบหลังได้ผล Gap", "Admin assigns assessments only — IDP and courses are recommended by the system after the gap analysis.")}>
            <form action={assignCycle} className="form">
              <input type="hidden" name="cycleId" value={c.id} />
              <div className="field"><label>{t("กลุ่มเป้าหมาย", "Population")}</label>
                <select className="select" name="scope" defaultValue="all"><option value="all">{t("พนักงานทั้งหมด", "All employees")}</option><option value="dept">{t("ตามแผนก", "By department")}</option><option value="level">{t("ตามระดับ", "By level")}</option><option value="pick">{t("เลือกรายคน", "Pick people")}</option></select></div>
              <div className="grid g2">
                <div className="field"><label>Department</label><select className="select" name="department">{depts.map((x) => <option key={x}>{x}</option>)}</select></div>
                <div className="field"><label>Level</label><select className="select" name="level">{LEVELS.map((l) => <option key={l.code} value={l.code}>{l.en}</option>)}</select></div>
              </div>
              <details><summary className="small link">{t("เลือกรายคน", "Pick people")}</summary>
                <div className="grid g2 mt8">{users.filter((u) => u.role !== "ADMIN").map((u) => <label key={u.id} className="check xs"><input type="checkbox" name="userIds" value={u.id} /> {fullName(u)} ({u.employeeCode})</label>)}</div></details>
              <label className="check"><input type="checkbox" name="activate" defaultChecked /> {t("เปิดรอบทันที (ถ้าเป็นฉบับร่าง)", "Activate cycle now (if draft)")}</label>
              <label className="check"><input type="checkbox" name="notify" defaultChecked /> {t("แจ้งเตือนในระบบและอีเมล", "Notify in-app & e-mail")}</label>
              <Submit>{t("มอบหมาย", "Assign")}</Submit>
            </form>
          </Card>
        )}
      </div>
      {c && (
        <>
          <div className="grid g4">
            <Kpi label={t("มอบหมายแล้ว", "Assigned")} value={list.length} />
            <Kpi label={t("รอประเมินตนเอง", "Awaiting self")} value={cnt(["NOT_STARTED", "SELF_IN_PROGRESS"])} tone="yellow" />
            <Kpi label={t("รอหัวหน้า", "Awaiting manager")} value={cnt(["SELF_SUBMITTED", "MANAGER_IN_PROGRESS"])} tone="purple" />
            <Kpi label={t("เสร็จสิ้น", "Completed")} value={cnt(["COMPLETED"])} tone="green" bar={list.length ? (cnt(["COMPLETED"]) / list.length) * 100 : 0} barTone="green" />
          </div>
          <Card title={t("ติดตามการประเมิน", "Assessment Monitoring")}>
            <Tabs active={f} items={[{ key: "all", label: t("ทั้งหมด", "All"), href: `/admin/cycles/${id}` }, { key: "self", label: t("รอประเมินตนเอง", "Awaiting self"), href: `/admin/cycles/${id}?f=self` }, { key: "mgr", label: t("รอหัวหน้า", "Awaiting manager"), href: `/admin/cycles/${id}?f=mgr` }, { key: "done", label: t("เสร็จสิ้น", "Completed"), href: `/admin/cycles/${id}?f=done` }]} />
            <table className="t mt12"><thead><tr><th>{t("พนักงาน", "Employee")}</th><th>Level</th><th>{t("ผู้ประเมิน", "Evaluator")}</th><th>{t("สถานะ", "Status")}</th><th>Self</th><th>Manager</th><th>Final</th><th /></tr></thead>
              <tbody>{filtered.map((a) => (
                <tr key={a.id}><td><Person name={fullName(a.employee)} sub={a.employee.division ?? ""} /></td><td className="small">{levelLabel(a.levelSnapshot)}</td><td className="small">{mgrName(a.managerId)}</td>
                  <td><StatusBadge status={a.status} lang={lang} /></td><td className="small">{fmtDate(a.selfSubmittedAt, lang)}</td><td className="small">{fmtDate(a.managerSubmittedAt, lang)}</td><td><b>{num(a.finalScore)}</b></td>
                  <td>{(["SELF_SUBMITTED", "MANAGER_IN_PROGRESS"].includes(a.status) && !a.managerId) || a.status === "COMPLETED" ? <Link href={`/team/assessment/${a.id}`} className="link">{a.status === "COMPLETED" ? t("ดู", "View") : t("ประเมิน (ไม่มีหัวหน้า)", "Evaluate (no manager)")}</Link> : null}</td></tr>
              ))}</tbody></table>
          </Card>
        </>
      )}
    </>
  );
}
