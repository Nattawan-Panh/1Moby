import { eq, inArray } from "drizzle-orm";
import { db, schema } from "@/db";

function render(tpl: string, vars: Record<string, string | number>) {
  return tpl.replace(/\{\{\s*(\w+)\s*\}\}/g, (_, k) => String(vars[k] ?? ""));
}

let transporterPromise: Promise<import("nodemailer").Transporter | null> | null = null;
async function getTransporter() {
  if (!process.env.SMTP_HOST) return null;
  transporterPromise ??= import("nodemailer").then((nm) =>
    nm.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT || 587),
      secure: process.env.SMTP_SECURE === "true",
      auth: process.env.SMTP_USER ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS } : undefined,
    }),
  );
  return transporterPromise;
}

export async function sendEmail(to: string, subject: string, text: string, template?: string) {
  const t = await getTransporter();
  if (!t) {
    await db.insert(schema.emailLogs).values({ to, subject, template, status: "LOGGED", error: "SMTP not configured — email recorded only" });
    return;
  }
  try {
    await t.sendMail({ from: process.env.SMTP_FROM || "1Moby Competency <no-reply@1moby.co.th>", to, subject, text });
    await db.insert(schema.emailLogs).values({ to, subject, template, status: "SENT" });
  } catch (e) {
    await db.insert(schema.emailLogs).values({ to, subject, template, status: "FAILED", error: String(e) });
  }
}

/** Sends an in-app notification (and e-mail when the template enables it) to one or more users. */
export async function notify(
  userIds: string | string[],
  templateKey: string,
  vars: Record<string, string | number> = {},
  link?: string,
) {
  const ids = Array.isArray(userIds) ? userIds : [userIds];
  if (!ids.length) return;
  const tpl = await db.query.notificationTemplates.findFirst({ where: eq(schema.notificationTemplates.key, templateKey) });
  const subject = render(tpl?.subject ?? templateKey, vars);
  const body = render(tpl?.body ?? "", vars);
  if (tpl?.inApp !== false) {
    await db.insert(schema.notifications).values(ids.map((userId) => ({ userId, type: templateKey, title: subject, body, link })));
  }
  if (tpl?.email) {
    const recipients = await db.select({ email: schema.users.email }).from(schema.users).where(inArray(schema.users.id, ids));
    for (const r of recipients) await sendEmail(r.email, subject, body + (link ? `\n\n${process.env.AUTH_URL ?? ""}${link}` : ""), templateKey);
  }
}
