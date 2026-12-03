import { desc, eq } from "drizzle-orm";
import { Bell, CheckCheck } from "lucide-react";
import { db, schema } from "@/db";
import { getLang, requireUser } from "@/lib/session";
import { tr, relTime } from "@/lib/i18n";
import { markAllRead, openNotification } from "../actions";
import { Card, Tabs, Empty, Badge } from "@/components/ui";
import { Submit } from "@/components/client";

const TYPE_TONE: Record<string, "blue" | "orange" | "green" | "purple" | "red" | "yellow"> = {
  ASSESSMENT_ASSIGNED: "blue", ASSESSMENT_REMINDER: "orange", SELF_SUBMITTED: "purple", ASSESSMENT_COMPLETED: "green", IDP_CREATED: "purple", POSTTEST_LOCKED: "red",
  CERTIFICATE_ISSUED: "green", BADGE_EARNED: "yellow", MISSION_COMPLETED: "green", REDEMPTION_UPDATE: "orange", EVIDENCE_SUBMITTED: "purple", EVIDENCE_REVIEWED: "blue",
};

export default async function Notifications({ searchParams }: { searchParams: Promise<{ tab?: string }> }) {
  const user = await requireUser();
  const lang = await getLang();
  const t = tr(lang);
  const { tab = "all" } = await searchParams;
  const all = await db.query.notifications.findMany({ where: eq(schema.notifications.userId, user.id), orderBy: [desc(schema.notifications.createdAt)], limit: 200 });
  const list = tab === "unread" ? all.filter((n) => !n.readAt) : all;
  return (
    <Card>
      <div className="row between">
        <Tabs active={tab} items={[{ key: "all", label: t("ทั้งหมด", "All"), href: "/me/notifications", count: all.length }, { key: "unread", label: t("ยังไม่อ่าน", "Unread"), href: "/me/notifications?tab=unread", count: all.filter((n) => !n.readAt).length }]} />
        <form action={markAllRead}><Submit className="btn btn-outline btn-sm"><CheckCheck /> {t("อ่านทั้งหมด", "Mark all as read")}</Submit></form>
      </div>
      <div className="list mt16">
        {list.map((n) => (
          <form key={n.id} action={openNotification}>
            <input type="hidden" name="id" value={n.id} />
            <button type="submit" className="list-item" style={{ width: "100%", textAlign: "left", cursor: "pointer", background: n.readAt ? "#fff" : "var(--primary-50)" }}>
              <span className={`icon-tile tone-${TYPE_TONE[n.type] ?? "blue"}`} style={{ width: 38, height: 38 }}><Bell size={17} /></span>
              <div className="grow"><b>{n.title}</b><div className="small muted">{n.body}</div></div>
              <div className="right"><div className="xs muted">{relTime(n.createdAt, lang)}</div>{!n.readAt && <Badge tone="orange">{t("ใหม่", "New")}</Badge>}</div>
            </button>
          </form>
        ))}
        {!list.length && <Empty title={t("ไม่มีการแจ้งเตือน", "No notifications")} />}
      </div>
    </Card>
  );
}
