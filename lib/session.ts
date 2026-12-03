import "server-only";
import { cache } from "react";
import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import { eq } from "drizzle-orm";
import { auth } from "@/auth";
import { db, schema } from "@/db";
import type { Role } from "@/db/schema";

export const currentUser = cache(async () => {
  const session = await auth();
  const uid = (session as unknown as { uid?: string } | null)?.uid;
  if (!uid) return null;
  const user = await db.query.users.findFirst({ where: eq(schema.users.id, uid) });
  if (!user || !user.active) return null;
  return user;
});

export type CurrentUser = NonNullable<Awaited<ReturnType<typeof currentUser>>>;

export async function requireUser() {
  const u = await currentUser();
  if (!u) redirect("/login");
  return u;
}

/** Role hierarchy: ADMIN can access everything, MANAGER can access team + personal, EMPLOYEE personal only. */
export async function requireRole(...roles: Role[]) {
  const u = await requireUser();
  if (!roles.includes(u.role)) redirect("/me/dashboard?denied=1");
  return u;
}

/** True when the viewer may see data of `targetId` (self, admin, or manager in the reporting line). */
export async function canView(viewer: CurrentUser, targetId: string) {
  if (viewer.id === targetId || viewer.role === "ADMIN") return true;
  let cursor = await db.query.users.findFirst({ where: eq(schema.users.id, targetId) });
  for (let i = 0; cursor && i < 6; i++) {
    if (cursor.managerId === viewer.id) return true;
    if (!cursor.managerId) break;
    cursor = await db.query.users.findFirst({ where: eq(schema.users.id, cursor.managerId) });
  }
  return false;
}

export type Lang = "th" | "en";
export async function getLang(): Promise<Lang> {
  const c = (await cookies()).get("lang")?.value;
  return c === "en" ? "en" : "th";
}
