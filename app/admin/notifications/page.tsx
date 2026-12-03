import { desc } from "drizzle-orm";
import { Mail, Bell } from "lucide-react";
import { db, schema } from "@/db";
import { getLang, requireRole } from "@/lib/session";
import { tr } from "@/lib/i18n";
import { saveTemplate, saveSettings, runReminders } from "../actions";
import { Card, Tabs, Badge, StatusBadge, fmtDate, Empty } from "@/components/ui";
import { Modal, Submit } from "@/components/client";

export default async function AdminNotifications({ searchParams }: { searchParams: Promise<{ tab?: string }> }) {
  await requireRole("ADMIN");
  const lang = await getLang();
  const t = tr(lang);
  const { tab = "templates" } = await searchParams;
  const tpls = await db.query.notificationTemplates.findMany();
  const logs = await db.query.emailLogs.findMany({ orderBy: [desc(schema.emailLogs.createdAt)], limit: 100 });
  const settings = await db.query.systemSettings.findMany();
  const sv = (k: string, d: number) => (settings.find((s) => s.key === k)?.value as number) ?? d;
  const smtp = Boolean(process.env.SMTP_HOST);
  return (
    <Card>
      <Tabs active={tab} items={[{ key: "templates", label: t("Template การแจ้งเตือน", "Notification Templates"), href: "/admin/notifications" }, { key: "reminders", label: t("ตั้งค่าการเตือน", "Reminder Settings"), href: "/admin/notifications?tab=reminders" }, { key: "log", label: t("ประวัติการส่งอีเมล", "Sent Notification Log"), href: "/admin/notifications?tab=log" }]} />
      <div className="mt12">
        {!smtp && <div className="alert alert-warn" style={{ marginBottom: 12 }}><Mail /> {t("ยังไม่ได้ตั้งค่า SMTP — อีเมลจะถูกบันทึกใน Log แต่ไม่ถูกส่งจริง (ตั้งค่า SMTP_HOST, SMTP_USER, SMTP_PASS ใน Environment)", "SMTP not configured — e-mails are logged but not sent (set SMTP_HOST, SMTP_USER, SMTP_PASS in the environment).")}</div>}
        {tab === "templates" && <table className="t"><thead><tr><th>Template</th><th>{t("หัวเรื่อง", "Subject")}</th><th>{t("ช่องทาง", "Channels")}</th><th /></tr></thead>
          <tbody>{tpls.map((x) => <tr key={x.key}><td><b className="small">{x.name}</b><div className="xs muted">{x.key}</div></td><td className="small">{x.subject}</td>
            <td><div className="row" style={{ gap: 4 }}>{x.inApp && <Badge tone="blue"><Bell size={11} /> In-app</Badge>}{x.email && <Badge tone="purple"><Mail size={11} /> Email</Badge>}</div></td>
            <td><Modal trigger={t("แก้ไข", "Edit")} triggerClass="btn btn-outline btn-sm" title={x.name}>
              <form action={saveTemplate} className="form"><input type="hidden" name="key" value={x.key} />
                <div className="field"><label>{t("หัวเรื่อง", "Subject")}</label><input className="input" name="subject" defaultValue={x.subject} /></div>
                <div className="field"><label>{t("ข้อความ", "Body")}</label><textarea className="textarea" name="body" defaultValue={x.body} /><span className="help">{t("ตัวแปรเช่น {{cycle}} {{due}} {{course}} {{employee}}", "Variables like {{cycle}} {{due}} {{course}} {{employee}}")}</span></div>
                <div className="row"><label className="check"><input type="checkbox" name="inApp" defaultChecked={x.inApp} /> In-app</label><label className="check"><input type="checkbox" name="email" defaultChecked={x.email} /> Email</label></div>
                <Submit>{t("บันทึก", "Save")}</Submit></form></Modal></td></tr>)}</tbody></table>}
        {tab === "reminders" && <div className="grid g2">
          <Card title={t("กำหนดการเตือนอัตโนมัติ (ทุกวัน 08:00)", "Automatic reminders (daily 08:00)")}>
            <form action={saveSettings} className="form">
              <input type="hidden" name="return" value="/admin/notifications?tab=reminders" />
              {[["reminder.selfDaysBefore", t("เตือนพนักงานก่อนกำหนดประเมินตนเอง (วัน)", "Remind employees before self-assessment due (days)"), 7], ["reminder.managerDaysBefore", t("เตือนหัวหน้าก่อนกำหนดประเมิน (วัน)", "Remind managers before evaluation due (days)"), 5], ["reminder.learningDaysBefore", t("เตือนก่อนครบกำหนดเรียน (วัน)", "Remind before learning deadline (days)"), 3]].map(([k, l, d]) => (
                <div key={k as string} className="field"><label>{l as string}</label><input type="hidden" name="settingKey" value={k as string} /><input className="input" type="number" name={k as string} defaultValue={sv(k as string, d as number)} /></div>))}
              <Submit>{t("บันทึก", "Save")}</Submit>
            </form>
          </Card>
          <Card title={t("ส่งการเตือนตอนนี้", "Run reminders now")}>
            <p className="small muted">{t("ระบบส่งอัตโนมัติผ่าน Vercel Cron ที่ /api/cron/reminders — กดปุ่มนี้เพื่อทดสอบหรือส่งทันที (ไม่ส่งซ้ำในวันเดียวกัน)", "Runs automatically via Vercel Cron at /api/cron/reminders — use this to send immediately (no duplicates on the same day).")}</p>
            <form action={runReminders} className="mt12"><Submit>{t("ส่งเตือนตอนนี้", "Send reminders now")}</Submit></form>
          </Card>
        </div>}
        {tab === "log" && (logs.length ? <table className="t"><thead><tr><th>{t("เวลา", "Time")}</th><th>{t("ถึง", "To")}</th><th>{t("หัวเรื่อง", "Subject")}</th><th>Template</th><th>Status</th></tr></thead>
          <tbody>{logs.map((l) => <tr key={l.id}><td className="xs nowrap">{fmtDate(l.createdAt, lang, true)}</td><td className="small">{l.to}</td><td className="small">{l.subject}{l.error && <div className="xs muted">{l.error}</div>}</td><td className="xs">{l.template}</td><td><StatusBadge status={l.status} lang={lang} /></td></tr>)}</tbody></table> : <Empty title={t("ยังไม่มีการส่ง", "Nothing sent yet")} />)}
      </div>
    </Card>
  );
}
