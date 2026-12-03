import { desc, eq } from "drizzle-orm";
import { Plus } from "lucide-react";
import { db, schema } from "@/db";
import { getLang, requireRole } from "@/lib/session";
import { tr } from "@/lib/i18n";
import { saveMission, savePointRules, adjustPoints, saveBadge } from "../actions";
import { Card, Tabs, Badge, fullName, fmtDate, Kpi } from "@/components/ui";
import { Modal, Submit } from "@/components/client";

const METRICS = ["LESSON_COMPLETE", "QUIZ_PASS", "IDP_UPDATE", "COURSE_COMPLETE", "POSTTEST_PASS", "LOGIN"];
const CRITERIA = ["ASSESSMENT_SELF", "ASSESSMENT_COMPLETE", "FIRST_COURSE", "FIVE_COURSES", "IDP_GOAL", "MISSIONS_10", "PERFECT_QUIZ"];

export default async function Engagement({ searchParams }: { searchParams: Promise<{ tab?: string }> }) {
  await requireRole("ADMIN");
  const lang = await getLang();
  const t = tr(lang);
  const { tab = "missions" } = await searchParams;
  const missions = await db.query.missions.findMany();
  const progress = await db.query.missionProgress.findMany();
  const rules = await db.query.pointRules.findMany();
  const settings = await db.query.systemSettings.findMany();
  const sv = (k: string, d: number) => (settings.find((s) => s.key === k)?.value as number) ?? d;
  const badges = await db.query.badges.findMany();
  const owned = await db.query.userBadges.findMany();
  const users = await db.query.users.findMany({ where: eq(schema.users.active, true), orderBy: (u, { asc }) => [asc(u.firstName)] });
  const tx = tab === "points" ? await db.query.pointTransactions.findMany({ orderBy: [desc(schema.pointTransactions.createdAt)], limit: 60 }) : [];
  const uname = (id: string) => { const u = users.find((x) => x.id === id); return u ? fullName(u) : "–"; };
  type M = (typeof missions)[number];
  const missionForm = (m?: M) => (
    <form action={saveMission} className="form">{m && <input type="hidden" name="id" value={m.id} />}
      <div className="grid g2"><div className="field"><label>Title (EN)</label><input className="input" name="title" required defaultValue={m?.title} /></div><div className="field"><label>ชื่อ (TH)</label><input className="input" name="titleTh" defaultValue={m?.titleTh ?? ""} /></div></div>
      <div className="grid g4">
        <div className="field"><label>{t("รอบ", "Period")}</label><select className="select" name="period" defaultValue={m?.period ?? "DAILY"}><option>DAILY</option><option>WEEKLY</option><option>SPECIAL</option></select></div>
        <div className="field"><label>{t("ตัวชี้วัด", "Metric")}</label><select className="select" name="metric" defaultValue={m?.metric}>{METRICS.map((x) => <option key={x}>{x}</option>)}</select></div>
        <div className="field"><label>{t("เป้าหมาย", "Target")}</label><input className="input" type="number" name="target" defaultValue={m?.target ?? 1} /></div>
        <div className="field"><label>{t("แต้ม", "Points")}</label><input className="input" type="number" name="points" defaultValue={m?.points ?? 10} /></div>
      </div>
      <label className="check"><input type="checkbox" name="active" defaultChecked={m?.active ?? true} /> Active</label><Submit>{t("บันทึก", "Save")}</Submit>
    </form>
  );
  type B = (typeof badges)[number];
  const badgeForm = (b?: B) => (
    <form action={saveBadge} className="form">{b && <input type="hidden" name="id" value={b.id} />}
      <div className="grid g2"><div className="field"><label>Code</label><input className="input" name="code" required defaultValue={b?.code} /></div><div className="field"><label>Name</label><input className="input" name="name" required defaultValue={b?.name} /></div></div>
      <div className="field"><label>Description</label><input className="input" name="description" defaultValue={b?.description} /></div>
      <div className="grid g3"><div className="field"><label>{t("เงื่อนไข", "Criteria")}</label><select className="select" name="criteria" defaultValue={b?.criteria}>{CRITERIA.map((x) => <option key={x}>{x}</option>)}</select></div>
        <div className="field"><label>Icon</label><select className="select" name="icon" defaultValue={b?.icon}>{["award", "star", "book", "check", "target", "zap", "clipboard"].map((x) => <option key={x}>{x}</option>)}</select></div>
        <div className="field"><label>Color</label><input className="input" type="color" name="color" defaultValue={b?.color ?? "#FFA400"} style={{ height: 40 }} /></div></div>
      <Submit>{t("บันทึก", "Save")}</Submit>
    </form>
  );
  return (
    <>
      <div className="grid g4">
        <Kpi label={t("ภารกิจที่เปิด", "Active missions")} value={missions.filter((m) => m.active).length} />
        <Kpi label={t("ภารกิจที่สำเร็จ", "Missions completed")} value={progress.filter((p) => p.completedAt).length} tone="green" />
        <Kpi label={t("เหรียญที่มอบ", "Badges awarded")} value={owned.length} tone="yellow" />
        <Kpi label={t("แต้มสูงสุด/วัน", "Daily cap")} value={sv("points.dailyCap", 500)} hint={`${t("หมดอายุ", "Expiry")} ${sv("points.expiryMonths", 12)} ${t("เดือน", "months")}`} tone="purple" />
      </div>
      <Card>
        <Tabs active={tab} items={[{ key: "missions", label: t("ภารกิจ (Mission Template)", "Mission Templates"), href: "/admin/engagement" }, { key: "points", label: t("กฎแต้ม / ปรับแต้ม / ประวัติ", "Point Rules / Adjustment / Log"), href: "/admin/engagement?tab=points" }, { key: "badges", label: t("เหรียญรางวัล", "Badges"), href: "/admin/engagement?tab=badges" }]} />
        <div className="mt12">
          {tab === "missions" && <>
            <div className="row end"><Modal trigger={<><Plus /> {t("เพิ่มภารกิจ", "Add mission")}</>} title={t("ภารกิจ", "Mission")} wide>{missionForm()}</Modal></div>
            <table className="t mt12"><thead><tr><th>Mission</th><th>{t("รอบ", "Period")}</th><th>Metric</th><th className="center">Target</th><th className="center">Points</th><th className="center">{t("สำเร็จ", "Completed")}</th><th>Status</th><th /></tr></thead>
              <tbody>{missions.map((m) => <tr key={m.id}><td><b>{m.title}</b><div className="xs muted">{m.titleTh}</div></td><td><Badge tone="blue">{m.period}</Badge></td><td className="small">{m.metric}</td><td className="center">{m.target}</td><td className="center">+{m.points}</td>
                <td className="center">{progress.filter((p) => p.missionId === m.id && p.completedAt).length}</td><td><Badge tone={m.active ? "green" : "gray"}>{m.active ? "Active" : "Off"}</Badge></td><td><Modal trigger={t("แก้ไข", "Edit")} triggerClass="btn btn-outline btn-sm" title={m.title} wide>{missionForm(m)}</Modal></td></tr>)}</tbody></table>
          </>}
          {tab === "points" && <div className="grid g-60">
            <div className="stack">
              <Card title={t("กฎการให้แต้ม", "Point rules")}>
                <form action={savePointRules} className="form">
                  <table className="t"><tbody>{rules.map((r) => <tr key={r.key}><td><b className="small">{r.label}</b><div className="xs muted">{r.description}</div><input type="hidden" name="key" value={r.key} /></td>
                    <td><input className="input sm" type="number" name={`p_${r.key}`} defaultValue={r.points} style={{ width: 80 }} /></td><td><label className="check xs"><input type="checkbox" name={`a_${r.key}`} defaultChecked={r.active} /> on</label></td></tr>)}</tbody></table>
                  <div className="grid g2"><div className="field"><label>{t("แต้มสูงสุดต่อวัน", "Daily cap")}</label><input className="input" type="number" name="points.dailyCap" defaultValue={sv("points.dailyCap", 500)} /></div>
                    <div className="field"><label>{t("อายุแต้ม (เดือน)", "Point expiry (months)")}</label><input className="input" type="number" name="points.expiryMonths" defaultValue={sv("points.expiryMonths", 12)} /></div></div>
                  <div className="alert alert-info small">{t("การประเมินให้เหรียญแทนแต้มเพื่อป้องกันการให้คะแนนเกินจริง", "Assessments award badges, not points, to avoid gaming incentives.")}</div>
                  <Submit>{t("บันทึก", "Save")}</Submit>
                </form>
              </Card>
              <Card title={t("ปรับแต้ม (Point Adjustment)", "Point adjustment")}>
                <form action={adjustPoints} className="form">
                  <select className="select" name="userId">{users.map((u) => <option key={u.id} value={u.id}>{fullName(u)} ({u.employeeCode})</option>)}</select>
                  <div className="grid g2"><input className="input" type="number" name="amount" placeholder={t("+/- แต้ม", "+/- points")} required /><input className="input" name="reason" placeholder={t("เหตุผล", "Reason")} required /></div>
                  <Submit confirm={t("ยืนยันปรับแต้ม?", "Confirm adjustment?")}>{t("ปรับแต้ม", "Adjust")}</Submit>
                </form>
              </Card>
            </div>
            <Card title={t("ประวัติแต้มล่าสุด", "Point transaction log")} action={<a className="link" href="/api/export?type=points">Export →</a>}>
              <table className="t"><tbody>{tx.map((x) => <tr key={x.id}><td className="xs muted nowrap">{fmtDate(x.createdAt, lang, true)}</td><td className="small">{uname(x.userId)}<div className="xs muted">{x.reason}</div></td><td><Badge tone="gray">{x.sourceType}</Badge></td><td className="right"><b style={{ color: x.amount > 0 ? "var(--green)" : "var(--red)" }}>{x.amount > 0 ? "+" : ""}{x.amount}</b></td></tr>)}</tbody></table>
            </Card>
          </div>}
          {tab === "badges" && <>
            <div className="row end"><Modal trigger={<><Plus /> {t("เพิ่มเหรียญ", "Add badge")}</>} title="Badge" wide>{badgeForm()}</Modal></div>
            <table className="t mt12"><thead><tr><th /><th>Badge</th><th>{t("เงื่อนไข", "Criteria")}</th><th className="center">{t("ผู้ได้รับ", "Holders")}</th><th /></tr></thead>
              <tbody>{badges.map((b) => <tr key={b.id}><td><span className="avatar sm" style={{ background: b.color }}>★</span></td><td><b>{b.name}</b><div className="xs muted">{b.description}</div></td><td className="small">{b.criteria}</td><td className="center">{owned.filter((o) => o.badgeId === b.id).length}</td><td><Modal trigger={t("แก้ไข", "Edit")} triggerClass="btn btn-outline btn-sm" title={b.name} wide>{badgeForm(b)}</Modal></td></tr>)}</tbody></table>
          </>}
        </div>
      </Card>
    </>
  );
}
