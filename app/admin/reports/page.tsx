import Link from "next/link";
import { FileSpreadsheet, BarChart3, ClipboardList, BookOpen, Map as MapIcon, Gift, Users } from "lucide-react";
import { desc } from "drizzle-orm";
import { db, schema } from "@/db";
import { getLang, requireRole } from "@/lib/session";
import { tr } from "@/lib/i18n";
import { Card } from "@/components/ui";

export default async function Reports() {
  await requireRole("ADMIN");
  const lang = await getLang();
  const t = tr(lang);
  const cycles = await db.query.cycles.findMany({ orderBy: [desc(schema.cycles.startDate)] });
  const items = [
    { icon: BarChart3, tone: "red", title: t("รายงาน Gap Analysis", "Gap Analysis Report"), desc: t("Gap รายบุคคล × Competency พร้อมสถานะ Critical/Fit/Strength", "Per-person × competency gaps with Critical/Fit/Strength"), view: "/admin/results", type: "gap", cycle: true },
    { icon: ClipboardList, tone: "blue", title: t("รายงานผลประเมิน", "Assessment Report"), desc: t("คะแนน Self/Manager ทุก Competency, KPI และคะแนนรวม", "Self/Manager scores per competency, KPI and final score"), view: "/admin/cycles", type: "assessment", cycle: true },
    { icon: BookOpen, tone: "green", title: t("รายงานการเรียน", "Learning Report"), desc: t("ความคืบหน้า Pre/Post-test การเรียนจบ", "Progress, pre/post-test, completion"), view: "/admin/lms?tab=progress", type: "learning" },
    { icon: MapIcon, tone: "purple", title: t("รายงาน IDP", "IDP Report"), desc: t("เป้าหมาย ระดับปัจจุบัน/เป้าหมาย ความคืบหน้า", "Goals, current/target level, progress"), view: "/admin/idp", type: "idp" },
    { icon: Gift, tone: "orange", title: t("รายงาน Engagement & รางวัล", "Engagement & Reward Report"), desc: t("ประวัติแต้มและการแลกรางวัล", "Point transactions and redemptions"), view: "/admin/engagement?tab=points", type: "points" },
    { icon: Users, tone: "teal", title: t("รายชื่อพนักงาน", "Employee List"), desc: t("รูปแบบเดียวกับไฟล์ Import (ใช้แก้ไขแล้วนำเข้ากลับได้)", "Same format as the import file (edit and re-import)"), view: "/admin/users", type: "users" },
  ];
  return (
    <>
      <div className="alert alert-info"><FileSpreadsheet /> {t("Export Center — ดาวน์โหลดรายงานเป็น Excel (.xlsx)", "Export Center — download reports as Excel (.xlsx)")}</div>
      <div className="grid g3">
        {items.map((it) => { const I = it.icon; return (
          <Card key={it.type}>
            <div className="row" style={{ alignItems: "flex-start" }}><span className={`icon-tile tone-${it.tone}`}><I /></span><div><b>{it.title}</b><p className="small muted">{it.desc}</p></div></div>
            <form action="/api/export" className="row mt12" method="get">
              <input type="hidden" name="type" value={it.type} />
              {it.cycle && <select name="cycle" className="select sm">{cycles.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}</select>}
              <button className="btn btn-primary btn-sm"><FileSpreadsheet size={14} /> Excel</button>
              <Link href={it.view} className="btn btn-outline btn-sm">{t("ดูในระบบ", "View")}</Link>
            </form>
          </Card>
        ); })}
      </div>
    </>
  );
}
