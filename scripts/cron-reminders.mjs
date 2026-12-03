// Railway Cron service entry: calls the reminders endpoint of the web service once and exits.
const url = `${process.env.APP_URL?.replace(/\/$/, "")}/api/cron/reminders`;
const res = await fetch(url, { headers: { authorization: `Bearer ${process.env.CRON_SECRET ?? ""}` } });
console.log(res.status, await res.text());
process.exit(res.ok ? 0 : 1);
