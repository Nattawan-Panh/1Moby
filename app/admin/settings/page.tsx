import { desc } from "drizzle-orm";
import { ShieldCheck, KeyRound } from "lucide-react";
import { db, schema } from "@/db";
import { getLang, requireRole } from "@/lib/session";
import { tr } from "@/lib/i18n";
import { providerIds } from "@/auth";
import { Card, Tabs, Badge, fmtDate, fullName, Empty } from "@/components/ui";
import { Submit } from "@/components/client";
import { ALLOWED_DOMAIN } from "@/lib/constants";

export default async function Settings({ searchParams }: { searchParams: Promise<{ tab?: string; m?: string }> }) {
  await requireRole("ADMIN");
  const lang = await getLang();
  const t = tr(lang);
  const { tab = "security", m = "" } = await searchParams;
  const settings = await db.query.systemSettings.findMany();
  const sv = (k: string, d: string | number) => settings.find((s) => s.key === k)?.value as string | number ?? d;
  const logs = tab === "activity" ? await db.query.activityLogs.findMany({ with: { user: true }, orderBy: [desc(schema.activityLogs.createdAt)], limit: 200 }) : [];
  const audits = tab === "audit" ? await db.query.auditTrail.findMany({ with: { actor: true }, orderBy: [desc(schema.auditTrail.createdAt)], limit: 200 }) : [];
  const shown = m ? logs.filter((l) => l.module === m) : logs;
  return (
    <Card>
      <Tabs active={tab} items={[{ key: "security", label: t("SSO และความปลอดภัย", "SSO & Security"), href: "/admin/settings" }, { key: "activity", label: "Activity Log", href: "/admin/settings?tab=activity" }, { key: "audit", label: "Audit Trail", href: "/admin/settings?tab=audit" }]} />
      <div className="mt12">
        {tab === "security" && <div className="grid g2">
          <Card title={<b className="row" style={{ gap: 6 }}><KeyRound size={16} /> Single Sign-On</b>}>
            <table className="t"><tbody>
              <tr><td>Microsoft Entra ID (Azure AD)</td><td>{providerIds.microsoft ? <Badge tone="green">Enabled</Badge> : <Badge tone="gray">Not configured</Badge>}</td></tr>
              <tr><td>Google Workspace</td><td>{providerIds.google ? <Badge tone="green">Enabled</Badge> : <Badge tone="gray">Not configured</Badge>}</td></tr>
              <tr><td>{t("อีเมล + รหัสผ่าน", "E-mail + password")}</td><td><Badge tone="blue">Enabled</Badge></td></tr>
              <tr><td>{t("โหมดเดโม (เลือก persona)", "Demo mode (persona picker)")}</td><td>{providerIds.demo ? <Badge tone="yellow">On — {t("ปิดก่อนใช้งานจริง", "turn off in production")}</Badge> : <Badge tone="gray">Off</Badge>}</td></tr>
              <tr><td>{t("โดเมนที่อนุญาต", "Allowed domain")}</td><td><b>@{ALLOWED_DOMAIN}</b></td></tr>
            </tbody></table>
            <p className="xs muted mt8">{t("ตั้งค่า SSO ผ่าน Environment Variables: AUTH_MICROSOFT_ENTRA_ID_ID / _SECRET / _ISSUER หรือ AUTH_GOOGLE_ID / AUTH_GOOGLE_SECRET — ผู้ใช้ต้องถูกนำเข้าในระบบก่อนจึงเข้าได้", "Configure SSO via env vars: AUTH_MICROSOFT_ENTRA_ID_ID / _SECRET / _ISSUER or AUTH_GOOGLE_ID / AUTH_GOOGLE_SECRET — users must exist in the system to sign in.")}</p>
          </Card>
          <Card title={<b className="row" style={{ gap: 6 }}><ShieldCheck size={16} /> {t("ความปลอดภัย", "Security")}</b>}>
            <div className="stack">
              <div className="row between small"><span>{t("อายุ Session", "Session lifetime")}</span><b>{process.env.SESSION_HOURS || 10} {t("ชั่วโมง (ตั้งค่า SESSION_HOURS)", "hours (SESSION_HOURS)")}</b></div>
              <ul className="small muted" style={{ paddingLeft: 18, margin: 0 }}>
                <li>Role-based access control ({t("ตรวจสิทธิ์ฝั่งเซิร์ฟเวอร์ทุกหน้าและทุก action", "enforced server-side on every page and action")})</li>
                <li>{t("หัวหน้าเห็นเฉพาะลูกทีมในสาย / พนักงานเห็นเฉพาะผลของตนเอง", "Managers see only their reporting line; employees see only their own results")}</li>
                <li>{t("บันทึก Activity Log และ Audit Trail ทุกการเปลี่ยนแปลงสำคัญ", "Activity log & audit trail for every important change")}</li>
              </ul>
            </div>
          </Card>
        </div>}
        {tab === "activity" && <>
          <form className="filters"><select name="m" className="select sm" defaultValue={m}><option value="">{t("ทุกโมดูล", "All modules")}</option>{["AUTH", "ASSESSMENT", "IDP", "LMS", "REWARD", "USER", "REPORT", "SYSTEM"].map((x) => <option key={x}>{x}</option>)}</select><input type="hidden" name="tab" value="activity" /><button className="btn btn-outline btn-sm">Filter</button></form>
          <table className="t mt12"><thead><tr><th>{t("เวลา", "Time")}</th><th>{t("ผู้ใช้", "User")}</th><th>{t("โมดูล", "Module")}</th><th>Action</th><th>Detail</th></tr></thead>
            <tbody>{shown.map((l) => <tr key={l.id}><td className="xs nowrap">{fmtDate(l.createdAt, lang, true)}</td><td className="small">{l.user ? fullName(l.user) : "System"}</td><td><Badge tone="blue">{l.module}</Badge></td><td className="small"><b>{l.action}</b></td><td className="xs muted">{l.detail}</td></tr>)}</tbody></table>
          {!shown.length && <Empty title="–" />}
        </>}
        {tab === "audit" && (audits.length ? <table className="t"><thead><tr><th>{t("เวลา", "Time")}</th><th>{t("ผู้ทำรายการ", "Actor")}</th><th>Entity</th><th>Action</th><th>{t("การเปลี่ยนแปลง", "Change")}</th></tr></thead>
          <tbody>{audits.map((a) => <tr key={a.id}><td className="xs nowrap">{fmtDate(a.createdAt, lang, true)}</td><td className="small">{a.actor ? fullName(a.actor) : "System"}</td><td className="small">{a.entity}<div className="xs muted">{a.entityId?.slice(0, 8)}</div></td>
            <td><Badge tone={a.action === "DELETE" || a.action === "REJECT" ? "red" : a.action === "CREATE" || a.action === "IMPORT" ? "green" : "blue"}>{a.action}</Badge></td>
            <td className="xs muted" style={{ maxWidth: 420, wordBreak: "break-word" }}>{a.before ? <div>− {JSON.stringify(a.before).slice(0, 160)}</div> : null}{a.after ? <div>+ {JSON.stringify(a.after).slice(0, 160)}</div> : null}</td></tr>)}</tbody></table> : <Empty title="–" />)}
      </div>
    </Card>
  );
}
