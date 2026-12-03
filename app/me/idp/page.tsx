import Link from "next/link";
import { eq } from "drizzle-orm";
import { Plus, Sparkles } from "lucide-react";
import { db, schema } from "@/db";
import { getLang, requireUser } from "@/lib/session";
import { tr } from "@/lib/i18n";
import { idpOverview } from "@/lib/queries";
import { latestResult } from "@/lib/services/assessment";
import { createIdp, addGoal } from "../actions";
import { Card, Ring, Bar, Tabs, StatusBadge, Badge, Empty, fmtDate, daysUntil, GroupTag } from "@/components/ui";
import { Modal, Submit } from "@/components/client";
import { ACTIVITY_TYPES } from "@/lib/constants";

export default async function MyIdp({ searchParams }: { searchParams: Promise<{ tab?: string; new?: string }> }) {
  const user = await requireUser();
  const lang = await getLang();
  const t = tr(lang);
  const { tab = "goals", new: preComp } = await searchParams;
  const o = await idpOverview(user.id);
  const primary = o.active[0];
  const comps = await db.query.competencies.findMany({ where: eq(schema.competencies.active, true), orderBy: (c, { asc }) => [asc(c.order)] });
  const result = await latestResult(user.id);
  const scoreOf = (cid: string) => result?.scores.find((s) => s.competencyId === cid);
  const pre = preComp ? scoreOf(preComp) : undefined;
  const completedGoals = o.goals.filter((g) => g.status === "COMPLETED").length;
  const overdue = o.goals.filter((g) => g.status !== "COMPLETED" && g.dueDate < new Date()).length;
  const today = new Date().toISOString().slice(0, 10);
  const half = new Date(Date.now() + 182 * 86400000).toISOString().slice(0, 10);

  const goalForm = primary && (
    <form action={addGoal} className="form">
      <input type="hidden" name="idpId" value={primary.id} />
      <div className="field"><label>{t("สมรรถนะที่ต้องการพัฒนา", "Competency")}</label>
        <select className="select" name="competencyId" defaultValue={preComp ?? ""}>
          <option value="">{t("— ไม่ระบุ —", "— none —")}</option>
          {comps.map((c) => <option key={c.id} value={c.id}>{c.nameEn} ({c.group})</option>)}
        </select></div>
      <div className="field"><label>{t("ชื่อเป้าหมาย", "Goal title")}</label><input className="input" name="title" required defaultValue={pre ? `Improve ${pre.competency.nameEn} from level ${pre.managerScore} to ${pre.expected}` : ""} /></div>
      <div className="grid g2">
        <div className="field"><label>{t("ระดับปัจจุบัน", "Current level")}</label><input className="input" type="number" min={1} max={4} name="currentLevel" defaultValue={pre?.managerScore ?? ""} /></div>
        <div className="field"><label>{t("ระดับเป้าหมาย", "Target level")}</label><input className="input" type="number" min={1} max={4} name="targetLevel" defaultValue={pre?.expected ?? ""} /></div>
        <div className="field"><label>{t("วันเริ่ม", "Start date")}</label><input className="input" type="date" name="startDate" defaultValue={today} required /></div>
        <div className="field"><label>{t("วันสิ้นสุด", "Due date")}</label><input className="input" type="date" name="dueDate" defaultValue={primary.endDate.toISOString().slice(0, 10)} required /></div>
      </div>
      <div className="field"><label>{t("รายละเอียด", "Description")}</label><textarea className="textarea" name="description" /></div>
      <Submit>{t("เพิ่มเป้าหมาย", "Add goal")}</Submit>
    </form>
  );

  return (
    <>
      <div className="page-head">
        <div><h2>{t("IDP ของฉัน", "My IDP")}</h2><p>{t("จัดการและติดตามแผนพัฒนารายบุคคล", "Manage and track your individual development plan")}</p></div>
        <div className="row">
          {primary && <Modal trigger={<><Plus /> {t("เพิ่มเป้าหมาย", "Add Goal")}</>} triggerClass="btn btn-outline" title={t("เพิ่มเป้าหมายพัฒนา", "Add development goal")}>{goalForm}</Modal>}
          <Modal trigger={<><Plus /> {t("สร้าง IDP ใหม่", "Create New IDP")}</>} triggerClass="btn btn-outline" title={t("สร้าง IDP ใหม่", "Create New IDP")}>
            <form action={createIdp} className="form">
              <input type="hidden" name="ai" value="1" />
              <div className="alert alert-info"><Sparkles /> {t("ให้ระบบสร้างเป้าหมายและกิจกรรมจากผล Gap Analysis ล่าสุดโดยอัตโนมัติ", "Let the system build goals and activities from your latest gap analysis.")}</div>
              <Submit className="btn btn-primary">{t("สร้างด้วย AI จาก Gap", "Generate with AI from gaps")}</Submit>
            </form>
            <div className="or">{t("หรือสร้างเอง", "or create manually")}</div>
            <form action={createIdp} className="form">
              <div className="field"><label>{t("ชื่อแผน", "Plan title")}</label><input className="input" name="title" defaultValue={`IDP ${new Date().getFullYear()}`} /></div>
              <div className="grid g2">
                <div className="field"><label>{t("วันเริ่ม", "Start")}</label><input className="input" type="date" name="startDate" defaultValue={today} /></div>
                <div className="field"><label>{t("วันสิ้นสุด", "End")}</label><input className="input" type="date" name="endDate" defaultValue={half} /></div>
              </div>
              <Submit className="btn btn-outline">{t("สร้าง IDP", "Create IDP")}</Submit>
            </form>
          </Modal>
        </div>
      </div>
      {preComp && primary && <Card title={t("เพิ่มเป้าหมายจากโปรไฟล์สมรรถนะ", "Add goal from competency profile")}>{goalForm}</Card>}

      {!primary ? <Card><Empty title={t("ยังไม่มี IDP", "No active IDP")}>{t("กด 'สร้าง IDP ใหม่' เพื่อเริ่ม", "Click 'Create New IDP' to start.")}</Empty></Card> : (
        <>
          <div className="grid g4">
            <div className="card row" style={{ gap: 16 }}><Ring value={o.progress} size={84} stroke={9} /><div><div className="xs muted bold">{t("ความคืบหน้ารวม", "OVERALL PROGRESS")}</div><b style={{ color: "var(--primary)" }}>{o.progress >= 100 ? t("สำเร็จ", "Completed") : t("กำลังดำเนินการ", "In Progress")}</b></div></div>
            <div className="card kpi"><div className="label">Active IDP</div><div className="value">{o.active.length}</div><div className="hint">{t("แผน", "Plan")}</div></div>
            <div className="card kpi"><div className="label">{t("เป้าหมายที่สำเร็จ", "Completed Goals")}</div><div className="value">{completedGoals}</div><div className="hint">{t(`จาก ${o.goals.length} เป้าหมาย`, `of ${o.goals.length} goals`)}</div></div>
            <div className="card kpi"><div className="label">{t("เป้าหมายเสร็จสิ้น", "Target Completion")}</div><div className="value" style={{ fontSize: 22 }}>{fmtDate(primary.endDate, lang)}</div><div className="hint">{t(`เหลือ ${daysUntil(primary.endDate)} วัน`, `${daysUntil(primary.endDate)} days remaining`)}</div></div>
          </div>
          <Card>
            <div className="row between" style={{ alignItems: "flex-start" }}>
              <div className="grow">
                <div className="xs muted bold">ACTIVE IDP OVERVIEW</div>
                <div className="row mt8"><h3 style={{ fontSize: 18, fontWeight: 800 }}>{primary.title}</h3><Badge tone="blue">Primary</Badge>{primary.aiGenerated && <Badge tone="purple"><Sparkles size={11} /> AI</Badge>}</div>
                <div className="row small mt8" style={{ gap: 24 }}>
                  <div><div className="xs muted">START DATE</div><b>{fmtDate(primary.startDate, lang)}</b></div>
                  <div><div className="xs muted">END DATE</div><b>{fmtDate(primary.endDate, lang)}</b></div>
                </div>
                <div className="row between small mt12"><span className="muted">{t("ความคืบหน้ารวม", "Overall Progress")}</span><b style={{ color: "var(--primary)" }}>{o.progress}%</b></div>
                <div className="mt8" style={{ maxWidth: 640 }}><Bar value={o.progress} /></div>
              </div>
              <div className="row" style={{ gap: 18 }}>
                {[[o.goals.length, "Goals"], [o.goals.filter((g) => g.status === "IN_PROGRESS").length, "In Progress"], [completedGoals, "Completed"], [overdue, "Overdue"]].map(([n, l]) => (
                  <div key={l as string} className="center"><b style={{ fontSize: 22 }}>{n}</b><div className="xs muted">{l}</div></div>
                ))}
              </div>
            </div>
          </Card>
          <Card>
            <Tabs active={tab} items={[
              { key: "goals", label: t("เป้าหมายและความคืบหน้า", "Goals & Progress"), href: "/me/idp" },
              { key: "activities", label: t("กิจกรรมพัฒนา", "Development Activities"), href: "/me/idp?tab=activities" },
              { key: "resources", label: t("แหล่งเรียนรู้", "Learning Resources"), href: "/me/idp?tab=resources" },
              { key: "timeline", label: "Timeline", href: "/me/idp?tab=timeline" },
            ]} />
            <div className="mt12">
              {tab === "goals" && (o.goals.length ? (
                <table className="t"><thead><tr><th>{t("เป้าหมาย", "Goal")}</th><th style={{ width: 200 }}>{t("ความคืบหน้า", "Progress")}</th><th>{t("สถานะ", "Status")}</th><th>{t("กำหนดเสร็จ", "Target Date")}</th><th /></tr></thead>
                  <tbody>{o.goals.map((g) => { const p = o.goalProgress(g); return (
                    <tr key={g.id}><td><Link href={`/me/idp/${g.id}`}><b>{g.title}</b></Link><div className="xs muted">{g.competency ? <GroupTag group={g.competency.group} /> : null} {g.description}</div></td>
                      <td><div className="row xs"><span className="muted grow">Progress</span><b style={{ color: p >= 100 ? "var(--green)" : "var(--primary)" }}>{p}%</b></div><Bar value={p} tone={p >= 100 ? "green" : ""} /></td>
                      <td><StatusBadge status={g.status} lang={lang} /></td><td className="nowrap">{fmtDate(g.dueDate, lang)}</td><td><Link href={`/me/idp/${g.id}`} className="link">›</Link></td></tr>
                  ); })}</tbody></table>
              ) : <Empty title={t("ยังไม่มีเป้าหมาย", "No goals yet")} />)}
              {tab === "activities" && (
                <table className="t"><thead><tr><th>{t("กิจกรรม", "Activity")}</th><th>{t("ประเภท", "Type")}</th><th>{t("เป้าหมาย", "Goal")}</th><th>{t("ความคืบหน้า", "Progress")}</th><th>{t("หลักฐาน", "Evidence")}</th></tr></thead>
                  <tbody>{o.goals.flatMap((g) => g.activities.map((a) => (
                    <tr key={a.id}><td><Link href={`/me/idp/${g.id}`}><b>{a.title}</b></Link></td><td><Badge tone="gray">{ACTIVITY_TYPES.find((x) => x.code === a.type)?.[lang === "th" ? "th" : "en"]}</Badge></td>
                      <td className="small muted">{g.title}</td><td style={{ width: 160 }}><Bar value={a.progress} /> <span className="xs muted">{a.progress}%</span></td>
                      <td>{a.evidence.length ? <StatusBadge status={a.evidence[a.evidence.length - 1].status} lang={lang} /> : <span className="muted xs">–</span>}</td></tr>
                  )))}</tbody></table>
              )}
              {tab === "resources" && (
                <div className="grid g3">{o.acts.filter((a) => a.course).map((a) => (
                  <Link key={a.id} href={`/me/learning/course/${a.courseId}`} className="card course-card">
                    <div className="course-cover" style={{ background: a.course!.coverColor }}><span className="xs">{a.course!.category}</span><b>{a.course!.title}</b></div>
                    <div className="course-body"><Bar value={a.progress} /><span className="xs muted">{a.progress}% · {a.course!.durationMin} min</span></div>
                  </Link>
                ))}{!o.acts.some((a) => a.course) && <Empty title={t("ยังไม่มีคอร์สใน IDP", "No courses in your IDP")} />}</div>
              )}
              {tab === "timeline" && (
                <div className="stack" style={{ gap: 10 }}>
                  {[...o.goals].sort((a, b) => a.dueDate.getTime() - b.dueDate.getTime()).map((g) => {
                    const span = primary.endDate.getTime() - primary.startDate.getTime() || 1;
                    const left = Math.max(0, ((g.startDate.getTime() - primary.startDate.getTime()) / span) * 100);
                    const width = Math.max(4, Math.min(100 - left, ((g.dueDate.getTime() - g.startDate.getTime()) / span) * 100));
                    return (
                      <div key={g.id} className="row"><div style={{ width: 260 }} className="small"><b>{g.title}</b><div className="xs muted">{fmtDate(g.startDate, lang)} – {fmtDate(g.dueDate, lang)}</div></div>
                        <div className="grow" style={{ position: "relative", height: 22, background: "#f1f4f9", borderRadius: 6 }}>
                          <div style={{ position: "absolute", left: `${left}%`, width: `${width}%`, top: 0, bottom: 0, borderRadius: 6, background: g.status === "COMPLETED" ? "var(--green)" : "var(--primary)", opacity: 0.85 }} />
                        </div></div>
                    );
                  })}
                </div>
              )}
            </div>
          </Card>
        </>
      )}
    </>
  );
}
