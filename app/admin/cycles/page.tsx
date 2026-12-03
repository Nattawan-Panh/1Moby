import Link from "next/link";
import { desc } from "drizzle-orm";
import { Plus } from "lucide-react";
import { db, schema } from "@/db";
import { getLang, requireRole } from "@/lib/session";
import { tr } from "@/lib/i18n";
import { Card, StatusBadge, Bar, fmtDate, Empty } from "@/components/ui";

export default async function Cycles() {
  await requireRole("ADMIN");
  const lang = await getLang();
  const t = tr(lang);
  const cycles = await db.query.cycles.findMany({ orderBy: [desc(schema.cycles.startDate)] });
  const all = await db.query.assessments.findMany();
  return (
    <Card title={t("รอบการประเมิน", "Assessment Cycles")} action={<Link href="/admin/cycles/new" className="btn btn-primary"><Plus /> {t("สร้างรอบประเมิน", "Create Cycle")}</Link>}>
      {cycles.length ? <table className="t"><thead><tr><th>{t("รอบ", "Cycle")}</th><th>{t("ช่วงเวลา", "Period")}</th><th>{t("กำหนดส่ง", "Deadlines")}</th><th>{t("สถานะ", "Status")}</th><th className="center">{t("ผู้ถูกประเมิน", "Assigned")}</th><th style={{ width: 200 }}>{t("เสร็จสิ้น", "Completed")}</th><th /></tr></thead>
        <tbody>{cycles.map((c) => { const a = all.filter((x) => x.cycleId === c.id); const done = a.filter((x) => x.status === "COMPLETED").length; const self = a.filter((x) => !["NOT_STARTED", "SELF_IN_PROGRESS"].includes(x.status)).length; return (
          <tr key={c.id}><td><b>{c.name}</b><div className="xs muted">{c.description}</div></td><td className="small">{fmtDate(c.startDate, lang)} – {fmtDate(c.endDate, lang)}</td>
            <td className="xs">Self: {fmtDate(c.selfDueDate, lang)}<br />Manager: {fmtDate(c.managerDueDate, lang)}</td><td><StatusBadge status={c.status} lang={lang} /></td><td className="center">{a.length}</td>
            <td><Bar value={a.length ? (done / a.length) * 100 : 0} tone="green" /><span className="xs muted">Self {self}/{a.length} · Final {done}/{a.length}</span></td>
            <td><Link href={`/admin/cycles/${c.id}`} className="btn btn-outline btn-sm">{t("จัดการ", "Manage")}</Link></td></tr>
        ); })}</tbody></table> : <Empty title={t("ยังไม่มีรอบ", "No cycles")} />}
    </Card>
  );
}
