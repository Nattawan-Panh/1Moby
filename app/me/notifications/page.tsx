import { desc, eq } from "drizzle-orm";
import { db, schema } from "@/db";
import { requireUser } from "@/lib/session";
import NotificationsPage, { type NotificationItem } from "@/components/v1/nested/Notifications";

const KIND: Record<string, { category: NotificationItem["category"]; icon: string }> = {
  ASSESSMENT_ASSIGNED: { category: "Assessment", icon: "📝" },
  ASSESSMENT_REMINDER: { category: "Assessment", icon: "⏰" },
  SELF_SUBMITTED: { category: "Assessment", icon: "📨" },
  ASSESSMENT_COMPLETED: { category: "Assessment", icon: "✅" },
  IDP_CREATED: { category: "IDP", icon: "🎯" },
  EVIDENCE_SUBMITTED: { category: "IDP", icon: "📎" },
  EVIDENCE_REVIEWED: { category: "IDP", icon: "🧾" },
  POSTTEST_LOCKED: { category: "Learning", icon: "🔒" },
  CERTIFICATE_ISSUED: { category: "Learning", icon: "🎓" },
  BADGE_EARNED: { category: "Badges", icon: "🏅" },
  MISSION_COMPLETED: { category: "Missions", icon: "🚀" },
  REDEMPTION_UPDATE: { category: "Rewards", icon: "🎁" },
};

export default async function Notifications() {
  const user = await requireUser();
  const all = await db.query.notifications.findMany({ where: eq(schema.notifications.userId, user.id), orderBy: [desc(schema.notifications.createdAt)], limit: 200 });
  const notifications: NotificationItem[] = all.map((n) => ({
    id: n.id,
    title: n.title,
    message: n.body,
    category: KIND[n.type]?.category ?? "Learning",
    icon: KIND[n.type]?.icon ?? "🔔",
    date: n.createdAt.toISOString(),
    href: n.link ?? "/me/notifications",
    read: !!n.readAt,
  }));
  return <NotificationsPage notifications={notifications} />;
}
