import { runScheduledReminders } from "@/lib/services/reminders";

/** Called daily by Vercel Cron (see vercel.json). Protected with CRON_SECRET. */
export async function GET(req: Request) {
  const secret = process.env.CRON_SECRET;
  if (secret && req.headers.get("authorization") !== `Bearer ${secret}`) return new Response("Unauthorized", { status: 401 });
  const r = await runScheduledReminders();
  return Response.json(r);
}
