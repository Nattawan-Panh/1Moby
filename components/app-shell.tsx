import { and, eq, isNull, sql } from "drizzle-orm";
import { db, schema } from "@/db";
import { getLang, requireUser } from "@/lib/session";
import { Sidebar, Topbar } from "./shell";
import { fullName } from "./ui";

export async function AppShell({ area, children }: { area: "me" | "admin"; children: React.ReactNode }) {
  const user = await requireUser();
  const lang = await getLang();
  const [{ unread }] = await db.select({ unread: sql<number>`count(*)` }).from(schema.notifications)
    .where(and(eq(schema.notifications.userId, user.id), isNull(schema.notifications.readAt)));
  let approvals = 0;
  if (user.role === "ADMIN") {
    const [r] = await db.select({ c: sql<number>`count(*)` }).from(schema.redemptions).where(eq(schema.redemptions.status, "PENDING"));
    approvals = Number(r.c);
  }
  const shellUser = { name: fullName(user), position: user.position, role: user.role, code: user.employeeCode };
  return (
    <div className="shell">
      <Sidebar user={shellUser} lang={lang} area={area} counts={{ notifications: Number(unread), approvals }} />
      <main className="main">
        <Topbar user={shellUser} lang={lang} unread={Number(unread)} />
        <div className="content">{children}</div>
      </main>
    </div>
  );
}
