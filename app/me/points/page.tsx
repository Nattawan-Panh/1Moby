import { desc, eq } from "drizzle-orm";
import { Award, BookOpen, CheckCircle2, ClipboardList, Star, Target, Zap, Clock, TrendingUp } from "lucide-react";
import { db, schema } from "@/db";
import { getLang, requireUser } from "@/lib/session";
import { tr } from "@/lib/i18n";
import { pointBalance, expiringSoon } from "@/lib/services/gamification";
import { Card, Kpi, Badge, Tabs, fmtDate, Empty } from "@/components/ui";

const ICONS: Record<string, typeof Award> = { clipboard: ClipboardList, check: CheckCircle2, book: BookOpen, award: Award, target: Target, zap: Zap, star: Star };

export default async function Points({ searchParams }: { searchParams: Promise<{ tab?: string }> }) {
  const user = await requireUser();
  const lang = await getLang();
  const t = tr(lang);
  const { tab = "badges" } = await searchParams;
  const balance = await pointBalance(user.id);
  const expiring = await expiringSoon(user.id, 60);
  const tx = await db.query.pointTransactions.findMany({ where: eq(schema.pointTransactions.userId, user.id), orderBy: [desc(schema.pointTransactions.createdAt)] });
  const earned = tx.filter((x) => x.amount > 0 && x.sourceType !== "REFUND").reduce((a, x) => a + x.amount, 0);
  const spent = -tx.filter((x) => x.sourceType === "REDEEM").reduce((a, x) => a + x.amount, 0);
  const all = await db.query.badges.findMany();
  const mine = await db.query.userBadges.findMany({ where: eq(schema.userBadges.userId, user.id) });
  const bySource = Object.entries(tx.filter((x) => x.amount > 0).reduce<Record<string, number>>((a, x) => ({ ...a, [x.sourceType]: (a[x.sourceType] ?? 0) + x.amount }), {}));
  return (
    <>
      <div className="grid g4">
        <Kpi label={t("แต้มคงเหลือ", "Available Points")} value={balance.toLocaleString()} hint="pts" icon={<Star />} tone="yellow" />
        <Kpi label={t("แต้มที่ได้รับทั้งหมด", "Total Earned")} value={earned.toLocaleString()} hint={t("ตลอดการใช้งาน", "all time")} icon={<TrendingUp />} tone="green" />
        <Kpi label={t("ใช้แลกรางวัล", "Redeemed")} value={spent.toLocaleString()} hint="pts" icon={<Award />} tone="purple" />
        <Kpi label={t("ใกล้หมดอายุ", "Expiring (60 days)")} value={expiring.toLocaleString()} hint={t("แต้มหมดอายุ 1 ปีหลังได้รับ", "Points expire 1 year after earning")} icon={<Clock />} tone="orange" />
      </div>
      <Card>
        <Tabs active={tab} items={[
          { key: "badges", label: t("เหรียญรางวัล", "Badges"), href: "/me/points", count: mine.length },
          { key: "history", label: t("ประวัติแต้ม", "Point Transaction History"), href: "/me/points?tab=history" },
          { key: "rules", label: t("วิธีได้แต้ม", "How to earn"), href: "/me/points?tab=rules" },
        ]} />
        <div className="mt16">
          {tab === "badges" && (
            <div className="grid g4">{all.map((b) => { const got = mine.find((m) => m.badgeId === b.id); const I = ICONS[b.icon] ?? Award; return (
              <div key={b.id} className="stat-tile center" style={{ opacity: got ? 1 : 0.45, padding: 18 }}>
                <span className="icon-tile" style={{ margin: "0 auto", width: 56, height: 56, borderRadius: "50%", background: got ? b.color : "#e3e7ee", color: "#fff" }}><I size={26} /></span>
                <b style={{ fontSize: 15, marginTop: 10 }}>{b.name}</b><span>{b.description}</span>
                <div className="xs mt8">{got ? <Badge tone="green">{t("ได้รับ", "Earned")} {fmtDate(got.awardedAt, lang)}</Badge> : <Badge tone="gray">{t("ยังไม่ได้รับ", "Locked")}</Badge>}</div>
              </div>
            ); })}</div>
          )}
          {tab === "history" && (tx.length ? (
            <table className="t"><thead><tr><th>{t("วันที่", "Date")}</th><th>{t("รายการ", "Description")}</th><th>{t("ประเภท", "Type")}</th><th className="right">{t("แต้ม", "Points")}</th><th>{t("หมดอายุ", "Expires")}</th></tr></thead>
              <tbody>{tx.map((x) => (
                <tr key={x.id}><td className="nowrap">{fmtDate(x.createdAt, lang, true)}</td><td><b>{x.reason}</b></td><td><Badge tone="gray">{x.sourceType}</Badge></td>
                  <td className="right"><b style={{ color: x.amount > 0 ? "var(--green)" : "var(--red)" }}>{x.amount > 0 ? "+" : ""}{x.amount}</b></td><td className="muted small">{x.amount > 0 ? fmtDate(x.expiresAt, lang) : "–"}</td></tr>
              ))}</tbody></table>
          ) : <Empty title={t("ยังไม่มีประวัติ", "No transactions")} />)}
          {tab === "rules" && (
            <div className="grid g2">
              <table className="t"><tbody>
                {[[t("Quiz ในบทเรียน (ตามความเร็ว)", "In-lesson quiz (by speed)"), "8 / 6 / 5 / 4 · +10 perfect · max 50/lesson"], [t("ผ่าน Post-test", "Pass post-test"), "30 / 20 / 10 (attempt 1/2/3)"], [t("เรียนจบคอร์ส", "Complete a course"), "100"],
                  [t("ปิดเป้าหมาย IDP", "Close an IDP goal"), "25"], [t("ภารกิจรายวัน/สัปดาห์", "Daily / weekly missions"), "10 – 100"], [t("ประเมินครบ", "Complete an assessment"), t("ได้เหรียญ (ไม่ใช่แต้ม)", "Badge (not points)")]].map(([a, b]) => <tr key={a}><td>{a}</td><td className="right"><b>{b}</b></td></tr>)}
              </tbody></table>
              <div className="stack">
                <div className="alert alert-info">{t("แต้มสูงสุด 500 แต้มต่อวัน และหมดอายุ 12 เดือนหลังได้รับ — การประเมินให้เหรียญแทนแต้มเพื่อป้องกันการให้คะแนนเกินจริง", "Max 500 pts/day; points expire 12 months after earning. Assessments award badges instead of points to avoid gaming incentives.")}</div>
                <Card title={t("แต้มตามแหล่งที่มา", "Points by source")}>{bySource.map(([k, v]) => <div key={k} className="row between small"><span>{k}</span><b>{v}</b></div>)}</Card>
              </div>
            </div>
          )}
        </div>
      </Card>
    </>
  );
}
