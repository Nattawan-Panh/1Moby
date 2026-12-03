import { Trophy, Medal } from "lucide-react";
import { getLang, requireUser } from "@/lib/session";
import { tr } from "@/lib/i18n";
import { leaderboard } from "@/lib/queries";
import { Card, Tabs, Person, Empty, Badge } from "@/components/ui";

export default async function Leaderboard({ searchParams }: { searchParams: Promise<{ period?: string; scope?: string }> }) {
  const user = await requireUser();
  const lang = await getLang();
  const t = tr(lang);
  const { period = "month", scope = "all" } = await searchParams;
  const since = period === "month" ? new Date(new Date().getFullYear(), new Date().getMonth(), 1) : period === "quarter" ? new Date(Date.now() - 90 * 86400000) : undefined;
  const rows = await leaderboard({ since, department: scope === "dept" ? user.department : undefined });
  const me = rows.find((r) => r.userId === user.id);
  const top = rows.slice(0, 3);
  const podium = [top[1], top[0], top[2]].filter(Boolean);
  const colors: Record<number, string> = { 1: "#FFA400", 2: "#C9D1DE", 3: "#E08A4B" };
  const q = (p: string, s: string) => `/me/leaderboard?period=${p}&scope=${s}`;
  return (
    <>
      <div className="row between wrap">
        <Tabs active={period} items={[{ key: "month", label: t("เดือนนี้", "This Month"), href: q("month", scope) }, { key: "quarter", label: t("90 วัน", "Last 90 days"), href: q("quarter", scope) }, { key: "all", label: t("ทั้งหมด", "All Time"), href: q("all", scope) }]} />
        <Tabs active={scope} items={[{ key: "all", label: t("ทั้งบริษัท", "Company"), href: q(period, "all") }, { key: "dept", label: user.department, href: q(period, "dept") }]} />
      </div>
      {rows.length ? (
        <>
          <div className="hero" style={{ justifyContent: "center", gap: 40, alignItems: "flex-end", padding: "28px 24px 0" }}>
            {podium.map((p) => { const place = p.rank; return (
              <div key={p.userId} className="center" style={{ width: 170 }}>
                <Medal size={place === 1 ? 40 : 30} color={colors[place]} />
                <div className="bold mt8">{p.firstName} {p.lastName[0]}.</div><div className="xs" style={{ opacity: 0.8 }}>{p.position}</div>
                <div style={{ background: "rgba(255,255,255,.15)", borderRadius: "12px 12px 0 0", height: place === 1 ? 110 : place === 2 ? 80 : 60, marginTop: 10, display: "grid", placeItems: "center" }}>
                  <b style={{ fontSize: 22, color: "var(--yellow)" }}>{p.points.toLocaleString()}<span className="xs" style={{ color: "#fff" }}> pts</span></b>
                </div>
              </div>
            ); })}
          </div>
          <div className="grid g-main">
            <Card title={<b className="row" style={{ gap: 6 }}><Trophy size={16} color="var(--yellow)" /> Top Learner</b>}>
              <table className="t"><thead><tr><th>#</th><th>{t("พนักงาน", "Employee")}</th><th>{t("แผนก", "Department")}</th><th className="center">{t("คอร์สที่จบ", "Courses")}</th><th className="right">{t("แต้ม", "Points")}</th></tr></thead>
                <tbody>{rows.map((r) => (
                  <tr key={r.userId} style={r.userId === user.id ? { background: "var(--primary-50)" } : undefined}>
                    <td><b>{r.rank}</b></td><td><Person name={`${r.firstName} ${r.lastName}`} sub={r.position} /></td><td className="small muted">{r.department}</td><td className="center">{r.courses}</td><td className="right"><b>{r.points.toLocaleString()}</b></td>
                  </tr>
                ))}</tbody></table>
            </Card>
            <Card title={t("อันดับของคุณ", "Your Rank")}>
              {me ? <div className="center stack" style={{ alignItems: "center" }}><b style={{ fontSize: 44, color: "var(--primary)" }}>#{me.rank}</b><Badge tone="yellow">{me.points} pts</Badge>
                <p className="small muted">{me.rank > 1 ? t(`อีก ${rows[me.rank - 2].points - me.points + 1} แต้มเพื่อแซงอันดับ ${me.rank - 1}`, `${rows[me.rank - 2].points - me.points + 1} pts to reach #${me.rank - 1}`) : t("คุณคืออันดับ 1!", "You're #1!")}</p></div>
                : <Empty title={t("ยังไม่มีแต้มในช่วงนี้", "No points in this period")} />}
            </Card>
          </div>
        </>
      ) : <Card><Empty title={t("ยังไม่มีข้อมูล", "No data yet")} /></Card>}
    </>
  );
}
