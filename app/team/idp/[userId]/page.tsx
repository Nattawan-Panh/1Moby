import { notFound } from "next/navigation";
import { eq } from "drizzle-orm";
import { db, schema } from "@/db";
import { canView, getLang, requireRole } from "@/lib/session";
import { tr } from "@/lib/i18n";
import { idpOverview } from "@/lib/queries";
import { latestResult } from "@/lib/services/assessment";
import { setTeamGoal, reviewEvidence } from "../../actions";
import { Card, PageHead, StatusBadge, Bar, Empty, fullName, fmtDate, GapNum, GroupTag, Badge } from "@/components/ui";
import { Submit } from "@/components/client";
import { ACTIVITY_TYPES } from "@/lib/constants";

export default async function MemberIdp({ params }: { params: Promise<{ userId: string }> }) {
  const me = await requireRole("MANAGER", "ADMIN");
  const lang = await getLang();
  const t = tr(lang);
  const { userId } = await params;
  const u = await db.query.users.findFirst({ where: eq(schema.users.id, userId) });
  if (!u || u.id === me.id || !(await canView(me, userId))) notFound();
  const o = await idpOverview(userId);
  const r = await latestResult(userId);
  const gaps = (r?.scores ?? []).filter((s) => (s.gap ?? 0) < 0).sort((a, b) => (a.gap ?? 0) - (b.gap ?? 0));
  const courses = await db.query.courses.findMany({ where: eq(schema.courses.published, true), orderBy: (c, { asc }) => [asc(c.title)] });
  const today = new Date().toISOString().slice(0, 10);
  const later = new Date(Date.now() + 120 * 86400000).toISOString().slice(0, 10);
  return (
    <>
      <PageHead crumbs={[{ label: "Team IDP", href: "/team/idp" }, { label: fullName(u) }]} title={`IDP — ${fullName(u)}`} sub={`${u.position} · ${t("ความคืบหน้ารวม", "Overall progress")} ${o.progress}%`} />
      <div className="grid g-main">
        <div className="stack">
          {o.goals.length ? o.goals.map((g) => (
            <Card key={g.id} title={<span className="row">{g.competency && <GroupTag group={g.competency.group} />}<b>{g.title}</b></span>} action={<StatusBadge status={g.status} lang={lang} />}>
              <div className="row small muted">{fmtDate(g.startDate, lang)} → {fmtDate(g.dueDate, lang)} · {t("ระดับ", "Level")} {g.currentLevel ?? "?"} → {g.targetLevel ?? "?"}</div>
              <div className="mt8"><Bar value={o.goalProgress(g)} /></div>
              <table className="t mt12"><tbody>{g.activities.map((a) => (
                <tr key={a.id}><td><b className="small">{a.title}</b><div className="xs muted">{ACTIVITY_TYPES.find((x) => x.code === a.type)?.en}</div></td><td style={{ width: 120 }}><Bar value={a.progress} /></td><td><StatusBadge status={a.status} lang={lang} /></td>
                  <td>{a.evidence.map((e) => (
                    <div key={e.id} className="row xs" style={{ marginBottom: 4 }}>
                      {e.fileId ? <a className="link" href={`/api/files/${e.fileId}`} target="_blank">{t("ไฟล์", "File")}</a> : <a className="link" href={e.url!} target="_blank">Link</a>}
                      <StatusBadge status={e.status} lang={lang} />
                      {e.status === "PENDING" && <form action={reviewEvidence} className="row"><input type="hidden" name="evidenceId" value={e.id} /><input type="hidden" name="return" value={`/team/idp/${userId}`} />
                        <Submit name="decision" value="approve" className="btn btn-success btn-sm">✓</Submit><Submit name="decision" value="reject" className="btn btn-danger btn-sm">✕</Submit></form>}
                    </div>
                  ))}</td></tr>
              ))}</tbody></table>
            </Card>
          )) : <Card><Empty title={t("ยังไม่มี IDP", "No IDP yet")} /></Card>}
        </div>
        <div className="stack">
          <Card title={t("Gap ที่ควรตั้งเป็นเป้าหมาย", "Gaps to target")}>
            {gaps.length ? <div className="stack" style={{ gap: 6 }}>{gaps.map((s) => <div key={s.id} className="row between small"><span>{s.competency.nameEn}</span><span>{s.managerScore}→{s.expected} <GapNum gap={s.gap} /></span></div>)}</div> : <span className="muted small">{t("ไม่มี Gap", "No gaps")}</span>}
          </Card>
          <Card title={t("ตั้งเป้าหมายพัฒนา", "Set development goal")}>
            <form action={setTeamGoal} className="form">
              <input type="hidden" name="userId" value={userId} />
              <div className="field"><label>Competency</label><select className="select" name="competencyId" defaultValue={gaps[0]?.competencyId ?? ""}>
                {(r?.scores ?? []).sort((a, b) => (a.gap ?? 0) - (b.gap ?? 0)).map((s) => <option key={s.competencyId} value={s.competencyId}>{s.competency.nameEn} (gap {s.gap ?? "–"})</option>)}</select></div>
              <div className="grid g2">
                <div className="field"><label>{t("ปัจจุบัน", "Current")}</label><input className="input" type="number" name="currentLevel" min={1} max={4} defaultValue={gaps[0]?.managerScore ?? 2} /></div>
                <div className="field"><label>{t("เป้าหมาย", "Target")}</label><input className="input" type="number" name="targetLevel" min={1} max={4} defaultValue={gaps[0]?.expected ?? 3} /></div>
                <div className="field"><label>{t("เริ่ม", "Start")}</label><input className="input" type="date" name="startDate" defaultValue={today} /></div>
                <div className="field"><label>{t("สิ้นสุด", "End")}</label><input className="input" type="date" name="dueDate" defaultValue={later} /></div>
              </div>
              <div className="field"><label>{t("ชื่อเป้าหมาย (ไม่บังคับ)", "Title (optional)")}</label><input className="input" name="title" placeholder={t("เช่น เพิ่มทักษะการเจรจาจาก Level 2 เป็น 3", "e.g. Raise negotiation from level 2 to 3")} /></div>
              <div className="field"><label>{t("คอร์สที่มอบหมาย", "Assign course")}</label><select className="select" name="courseId"><option value="">—</option>{courses.map((c) => <option key={c.id} value={c.id}>{c.title}</option>)}</select></div>
              <label className="check"><input type="checkbox" name="coaching" value="1" defaultChecked /> {t("เพิ่มกิจกรรม Coaching กับหัวหน้า", "Add a coaching activity with me")}</label>
              <Submit>{t("บันทึกเป้าหมาย", "Save goal")}</Submit>
            </form>
          </Card>
          <Badge tone="gray">{t("พนักงานจะได้รับแจ้งเตือนทันที", "The employee is notified immediately")}</Badge>
        </div>
      </div>
    </>
  );
}
