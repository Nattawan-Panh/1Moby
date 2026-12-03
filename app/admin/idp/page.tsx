import Link from "next/link";
import { eq } from "drizzle-orm";
import { Sparkles } from "lucide-react";
import { db, schema } from "@/db";
import { getLang, requireRole } from "@/lib/session";
import { tr } from "@/lib/i18n";
import { regenerateIdps } from "../actions";
import { reviewEvidence } from "@/app/team/actions";
import { Card, Kpi, Tabs, Person, Bar, StatusBadge, Empty, fullName, fmtDate, Badge } from "@/components/ui";
import { Submit } from "@/components/client";
import { ACTIVITY_TYPES } from "@/lib/constants";

export default async function AdminIdp({ searchParams }: { searchParams: Promise<{ tab?: string }> }) {
  await requireRole("ADMIN");
  const lang = await getLang();
  const t = tr(lang);
  const { tab = "tracking" } = await searchParams;
  const users = await db.query.users.findMany({ where: eq(schema.users.active, true) });
  const idps = await db.query.idps.findMany({ with: { goals: { with: { activities: { with: { evidence: true } }, competency: true } } } });
  const active = idps.filter((i) => i.status === "ACTIVE");
  const acts = active.flatMap((i) => i.goals.flatMap((g) => g.activities));
  const pending = idps.flatMap((i) => i.goals.flatMap((g) => g.activities.flatMap((a) => a.evidence.filter((e) => e.status === "PENDING").map((e) => ({ e, a, g, userId: i.userId })))));
  const name = (id: string) => { const u = users.find((x) => x.id === id); return u ? fullName(u) : "–"; };
  const byType = ACTIVITY_TYPES.map((ty) => ({ ...ty, n: acts.filter((a) => a.type === ty.code).length, done: acts.filter((a) => a.type === ty.code && a.status === "COMPLETED").length }));
  return (
    <>
      <div className="grid g4">
        <Kpi label="Active IDPs" value={active.length} hint={`${active.filter((i) => i.aiGenerated).length} AI-generated`} />
        <Kpi label={t("เป้าหมาย", "Goals")} value={active.flatMap((i) => i.goals).length} hint={`${active.flatMap((i) => i.goals).filter((g) => g.status === "COMPLETED").length} completed`} tone="green" />
        <Kpi label={t("ความคืบหน้าเฉลี่ย", "Avg progress")} value={`${acts.length ? Math.round(acts.reduce((a, x) => a + x.progress, 0) / acts.length) : 0}%`} />
        <Kpi label={t("หลักฐานรอตรวจ", "Evidence pending")} value={pending.length} tone="purple" />
      </div>
      <Card>
        <Tabs active={tab} items={[{ key: "tracking", label: t("ติดตาม IDP", "IDP Progress Tracking"), href: "/admin/idp" }, { key: "evidence", label: t("ตรวจหลักฐาน", "Evidence Review"), href: "/admin/idp?tab=evidence", count: pending.length }, { key: "settings", label: t("AI Recommendation & กิจกรรม", "AI Recommendation & Activities"), href: "/admin/idp?tab=settings" }]} />
        <div className="mt12">
          {tab === "tracking" && <table className="t"><thead><tr><th>{t("พนักงาน", "Employee")}</th><th>IDP</th><th className="center">{t("เป้าหมาย", "Goals")}</th><th style={{ width: 180 }}>{t("ความคืบหน้า", "Progress")}</th><th>{t("สิ้นสุด", "End")}</th></tr></thead>
            <tbody>{active.map((i) => { const a = i.goals.flatMap((g) => g.activities); const p = a.length ? Math.round(a.reduce((s, x) => s + x.progress, 0) / a.length) : 0; const u = users.find((x) => x.id === i.userId); return (
              <tr key={i.id}><td>{u && <Person name={fullName(u)} sub={u.division ?? ""} href={`/admin/users/${u.id}`} />}</td><td><b className="small">{i.title}</b> {i.aiGenerated && <Badge tone="purple">AI</Badge>}</td>
                <td className="center">{i.goals.filter((g) => g.status === "COMPLETED").length}/{i.goals.length}</td><td><Bar value={p} /><span className="xs muted">{p}%</span></td><td className="small">{fmtDate(i.endDate, lang)}</td></tr>
            ); })}</tbody></table>}
          {tab === "evidence" && (pending.length ? <table className="t"><thead><tr><th>{t("พนักงาน", "Employee")}</th><th>{t("กิจกรรม", "Activity")}</th><th>{t("หลักฐาน", "Evidence")}</th><th /></tr></thead>
            <tbody>{pending.map(({ e, a, g, userId }) => (
              <tr key={e.id}><td><b>{name(userId)}</b></td><td className="small"><b>{a.title}</b><div className="xs muted">{g.title}</div></td>
                <td>{e.fileId ? <a className="link" target="_blank" href={`/api/files/${e.fileId}`}>{t("ไฟล์", "File")}</a> : <a className="link" target="_blank" href={e.url!}>Link</a>}{e.note && <div className="xs">“{e.note}”</div>}</td>
                <td><form action={reviewEvidence} className="row"><input type="hidden" name="evidenceId" value={e.id} /><input type="hidden" name="return" value="/admin/idp?tab=evidence" />
                  <input className="input sm" name="note" placeholder="Note" style={{ width: 120 }} /><Submit name="decision" value="approve" className="btn btn-success btn-sm">{t("อนุมัติ", "Approve")}</Submit><Submit name="decision" value="reject" className="btn btn-danger btn-sm">{t("ส่งกลับ", "Return")}</Submit></form></td></tr>
            ))}</tbody></table> : <Empty title={t("ไม่มีหลักฐานรอตรวจ", "No pending evidence")} />)}
          {tab === "settings" && (
            <div className="grid g2">
              <Card title={<b className="row" style={{ gap: 6 }}><Sparkles size={16} color="var(--purple)" /> {t("วิธีที่ระบบแนะนำ IDP", "How AI recommendations work")}</b>}>
                <ol className="small" style={{ paddingLeft: 18, margin: 0, lineHeight: 1.8 }}>
                  <li>{t("ใช้ผลประเมินล่าสุดที่หัวหน้าประเมินแล้ว", "Use the latest manager-completed assessment")}</li>
                  <li>{t("คำนวณ Gap = คะแนนหัวหน้า − ระดับคาดหวัง และเลือกเฉพาะ Gap ติดลบ เรียงจากมากไปน้อย", "Gap = manager − expected; keep negative gaps, largest first")}</li>
                  <li>{t("จับคู่คอร์สที่ map กับ Competency นั้น (ตั้งค่าที่ LMS → Course → Competency mapping)", "Match courses mapped to that competency (LMS → Course → Competency mapping)")}</li>
                  <li>{t("สร้าง 1 เป้าหมายต่อ Gap + กิจกรรม Online Course (สูงสุด 2) + Coaching (Core/Managerial) หรือ OJT (Functional)", "One goal per gap + up to 2 Online Courses + Coaching (Core/Managerial) or OJT (Functional)")}</li>
                  <li>{t("เมื่อเรียนจบใน LMS กิจกรรมจะอัปเดตอัตโนมัติ และปิดเป้าหมายเมื่อทุกกิจกรรมเสร็จ (+25 แต้ม)", "LMS completion updates activities automatically; goals close when all activities are done (+25 pts)")}</li>
                </ol>
                <form action={regenerateIdps} className="form mt16">
                  <label className="check"><input type="checkbox" name="onlyMissing" defaultChecked /> {t("เฉพาะคนที่ยังไม่มี IDP", "Only people without an active IDP")}</label>
                  <Submit className="btn btn-primary" confirm={t("สร้าง IDP แนะนำตอนนี้?", "Generate recommended IDPs now?")}>{t("สร้าง IDP แนะนำทั้งบริษัท", "Generate recommended IDPs")}</Submit>
                </form>
              </Card>
              <Card title={t("ประเภทกิจกรรมพัฒนา", "Development activity types")}>
                <table className="t"><thead><tr><th>{t("ประเภท", "Type")}</th><th className="center">{t("จำนวน", "Count")}</th><th className="center">{t("เสร็จ", "Done")}</th></tr></thead>
                  <tbody>{byType.map((x) => <tr key={x.code}><td><b>{lang === "th" ? x.th : x.en}</b></td><td className="center">{x.n}</td><td className="center">{x.done}</td></tr>)}</tbody></table>
                <p className="xs muted mt8">{t("พนักงานเพิ่ม/แก้ไข/ลบกิจกรรมเองได้ใน My IDP และหัวหน้าตั้งเป้าหมายให้ได้ใน Team IDP", "Employees add/edit/delete activities in My IDP; managers set goals in Team IDP.")} <Link className="link" href="/admin/lms">LMS mapping →</Link></p>
              </Card>
            </div>
          )}
        </div>
      </Card>
    </>
  );
}
