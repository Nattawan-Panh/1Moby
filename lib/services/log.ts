import { db, schema } from "@/db";

export async function logActivity(userId: string | null, module: string, action: string, detail?: string) {
  try {
    await db.insert(schema.activityLogs).values({ userId, module, action, detail });
  } catch (e) {
    console.error("activity log failed", e);
  }
}

export async function audit(
  actorId: string | null,
  entity: string,
  entityId: string | null,
  action: "CREATE" | "UPDATE" | "DELETE" | "IMPORT" | "APPROVE" | "REJECT",
  before?: unknown,
  after?: unknown,
) {
  try {
    await db.insert(schema.auditTrail).values({
      actorId, entity, entityId, action,
      before: before === undefined ? null : JSON.parse(JSON.stringify(before)),
      after: after === undefined ? null : JSON.parse(JSON.stringify(after)),
    });
  } catch (e) {
    console.error("audit failed", e);
  }
}
