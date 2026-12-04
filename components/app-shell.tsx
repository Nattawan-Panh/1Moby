import { and, eq, isNull, sql } from "drizzle-orm";
import { db, schema } from "@/db";
import { requireUser } from "@/lib/session";
import { V1Sidebar, V1Topbar, ContentArea } from "./v1/shell";
import { PORTED } from "./v1/ported";
import { fullName } from "./ui";

export async function AppShell({ area, children }: { area: "me" | "admin"; children: React.ReactNode }) {
  const user = await requireUser();
  const [{ unread }] = await db.select({ unread: sql<number>`count(*)` }).from(schema.notifications)
    .where(and(eq(schema.notifications.userId, user.id), isNull(schema.notifications.readAt)));
  let approvals = 0;
  if (user.role === "ADMIN") {
    const [r] = await db.select({ c: sql<number>`count(*)` }).from(schema.redemptions).where(eq(schema.redemptions.status, "PENDING"));
    approvals = Number(r.c);
  }
  const v1User = { name: fullName(user), position: user.position, role: user.role, avatarText: (user.firstName[0] + (user.lastName[0] ?? "")).toUpperCase() };
  return (
    <div className="v1">
      <div className="app-shell">
        <V1Sidebar user={v1User} unread={Number(unread)} approvals={approvals} area={area} />
        <main className="main-area">
          <V1Topbar user={v1User} area={area} />
          <div className="content"><ContentArea ported={PORTED}>{children}</ContentArea></div>
        </main>
      </div>
    </div>
  );
}
