import { getLang, requireRole } from "@/lib/session";
import { tr } from "@/lib/i18n";
import { teamData, idpProgress } from "@/lib/team";
import { reviewEvidence } from "../actions";
import { fullName, fmtDate } from "@/components/ui";
import { v1TeamData } from "@/lib/v1team";
import { TeamIdpPage } from "@/components/v1/nested/TeamPages";

export default async function TeamIdp() {
  const me = await requireRole("MANAGER", "ADMIN");
  const lang = await getLang();
  const t = tr(lang);
  const d = await teamData(me);
  const pending = d.idps.flatMap((i) => i.goals.flatMap((g) => g.activities.flatMap((a) => a.evidence.filter((e) => e.status === "PENDING").map((e) => ({ e, a, g, userId: i.userId })))));
  const allGoals = d.idps.flatMap((i) => i.goals);
  const overdue = allGoals.filter((g) => g.status !== "COMPLETED" && g.dueDate < new Date()).length;
  const avg = d.members.length ? Math.round(d.members.reduce((a, m) => a + idpProgress(d.idps, m.id).pct, 0) / d.members.length) : 0;
  const name = (id: string) => { const m = d.members.find((x) => x.id === id); return m ? fullName(m) : "–"; };
  const data = await v1TeamData(me);
  const evidenceSlot = pending.length > 0 ? (
    <article className="manager-team-card">
      <div className="manager-team-card-title"><h2>{t("หลักฐานรอตรวจ", "Evidence awaiting review")}</h2><span>{pending.length} {t("รายการ", "items")} · {t("เป้าหมายเกินกำหนด", "overdue goals")} {overdue} · {t("ความคืบหน้าเฉลี่ย", "avg progress")} {avg}%</span></div>
      <div className="manager-team-table-scroll"><table className="manager-team-table">
        <thead><tr><th>{t("พนักงาน", "Employee")}</th><th>{t("กิจกรรม", "Activity")}</th><th>{t("ไฟล์/ลิงก์", "File / link")}</th><th>{t("ส่งเมื่อ", "Submitted")}</th><th /></tr></thead>
        <tbody>{pending.map(({ e, a, g, userId }) => (
          <tr key={e.id}>
            <td><strong>{name(userId)}</strong></td>
            <td><strong>{a.title}</strong><small style={{ display: "block" }}>{g.title}{e.note ? ` · “${e.note}”` : ""}</small></td>
            <td>{e.fileId ? <a href={`/api/files/${e.fileId}`} target="_blank">{t("เปิดไฟล์", "Open file")}</a> : <a href={e.url!} target="_blank">{t("เปิดลิงก์", "Open link")}</a>}</td>
            <td>{fmtDate(e.createdAt, lang)}</td>
            <td><form action={reviewEvidence} className="manager-team-controls">
              <input type="hidden" name="evidenceId" value={e.id} /><input type="hidden" name="return" value="/team/idp" />
              <input name="note" placeholder={t("ความเห็น", "Note")} />
              <button type="submit" name="decision" value="approve" className="manager-team-tool">✓ {t("อนุมัติ", "Approve")}</button>
              <button type="submit" name="decision" value="reject" className="manager-team-tool">↩ {t("ส่งกลับ", "Return")}</button>
            </form></td>
          </tr>
        ))}</tbody>
      </table></div>
    </article>
  ) : null;
  return <TeamIdpPage data={data} evidenceSlot={evidenceSlot} />;
}
