import Link from "next/link";
import { desc, eq } from "drizzle-orm";
import { CalendarDays, Target, Users, Code2, BarChart3, ClipboardCheck } from "lucide-react";
import { db, schema } from "@/db";
import { getLang, requireUser } from "@/lib/session";
import { tr } from "@/lib/i18n";
import { activeCycle } from "@/lib/services/assessment";
import { Badge, Card, Empty, StatusBadge, Tabs, fmtDate, daysUntil, num, Bar } from "@/components/ui";

export default async function MyAssessment({ searchParams }: { searchParams: Promise<{ tab?: string }> }) {
  const user = await requireUser();
  const lang = await getLang();
  const t = tr(lang);
  const { tab = "pending" } = await searchParams;
  const cycle = await activeCycle();
  const all = await db.query.assessments.findMany({
    where: eq(schema.assessments.employeeId, user.id),
    with: { cycle: true, scores: { with: { competency: true } }, kpis: true },
    orderBy: [desc(schema.assessments.createdAt)],
  });
  const current = all.find((a) => a.cycleId === cycle?.id);
  const pending = all.filter((a) => a.cycle.status === "ACTIVE" && a.status !== "COMPLETED");
  const completed = all.filter((a) => a.status === "COMPLETED" || a.cycle.status === "CLOSED");
  const left = daysUntil(cycle?.selfDueDate);
  const editable = current && ["NOT_STARTED", "SELF_IN_PROGRESS"].includes(current.status);

  const groups = current ? [
    { key: "CORE", icon: Target, tone: "blue", title: t("Core Assessment", "Core Assessment"), sub: t("สมรรถนะหลักขององค์กร", "Organization core competencies"), items: current.scores.filter((s) => s.competency.group === "CORE") },
    { key: "MANAGERIAL", icon: Users, tone: "purple", title: t("Managerial Assessment", "Managerial Assessment"), sub: t("สมรรถนะด้านการบริหาร (ตามระดับ)", "Management competencies (by level)"), items: current.scores.filter((s) => s.competency.group === "MANAGERIAL") },
    { key: "FUNCTIONAL", icon: Code2, tone: "orange", title: t("Functional Assessment", "Functional Assessment"), sub: t("สมรรถนะตามสายงาน", "Role-specific competencies"), items: current.scores.filter((s) => s.competency.group === "FUNCTIONAL") },
  ].filter((g) => g.items.length) : [];

  return (
    <>
      <Tabs active={tab} items={[
        { key: "pending", label: t("รอการประเมิน", "Pending Assessment"), href: "/me/assessment", count: pending.length },
        { key: "completed", label: t("ประเมินแล้ว", "Completed Assessment"), href: "/me/assessment?tab=completed", count: completed.length },
      ]} />

      {tab === "pending" ? (
        <>
          {cycle ? (
            <div className="hero">
              <span className="hero-icon"><CalendarDays /></span>
              <div>
                <div className="label">{t("รอบปัจจุบัน", "Current Cycle")}</div>
                <h3>{cycle.name}</h3>
                <div style={{ opacity: 0.85 }}>{t("ช่วงประเมิน", "Assessment Period")}: {fmtDate(cycle.startDate, lang)} – {fmtDate(cycle.endDate, lang)} · {t("ประเมินตนเองภายใน", "Self due")} {fmtDate(cycle.selfDueDate, lang)}</div>
              </div>
              <div className="box"><div className="label">{t("เวลาที่เหลือ", "Time Remaining")}</div><b>{Math.max(0, left ?? 0)}</b><span className="small">{t("วัน", "days")}</span></div>
            </div>
          ) : <Card><Empty title={t("ยังไม่มีรอบการประเมินที่เปิดอยู่", "No active assessment cycle")} /></Card>}

          {current && (
            <>
              <div className="row between">
                <div className="row"><b>{t("สถานะ", "Status")}:</b> <StatusBadge status={current.status} lang={lang} /></div>
                {editable && <Link href={`/me/assessment/${current.id}?g=REVIEW`} className="btn btn-primary">{t("ตรวจทานและส่ง", "Review & Submit")}</Link>}
                {!editable && <Link href={`/me/assessment/${current.id}`} className="btn btn-outline">{t("ดูแบบประเมินที่ส่งแล้ว", "View submitted assessment")}</Link>}
              </div>
              {groups.map((g) => {
                const Icon = g.icon;
                const done = g.items.filter((s) => s.selfScore !== null).length;
                return (
                  <div key={g.key}>
                    <div className="bold">{g.title}</div><div className="xs muted" style={{ marginBottom: 8 }}>{g.sub}</div>
                    <Card>
                      <div className="row" style={{ alignItems: "flex-start", gap: 16 }}>
                        <span className={`icon-tile tone-${g.tone}`}><Icon /></span>
                        <div className="grow">
                          <h3 style={{ fontSize: 16, fontWeight: 800 }}>{g.title}</h3>
                          <div className="muted small">{t(`ประเมิน ${g.items.length} สมรรถนะ`, `Assess ${g.items.length} competencies`)}</div>
                          <div className="row wrap mt8">{g.items.map((s) => <span key={s.id} className="pill">{s.competency.nameEn}</span>)}</div>
                          <div className="row mt12" style={{ maxWidth: 360 }}><div className="grow"><Bar value={(done / g.items.length) * 100} /></div><span className="xs muted">{done}/{g.items.length}</span></div>
                        </div>
                        <div className="right stack" style={{ gap: 8, alignItems: "flex-end" }}>
                          <span className="small muted">{t("ครบกำหนด", "Due Date")} <b style={{ color: "var(--orange)" }}>{fmtDate(cycle!.selfDueDate, lang)}</b></span>
                          <Badge tone={done === g.items.length ? "green" : done ? "blue" : "yellow"}>{done === g.items.length ? t("ครบแล้ว", "Done") : done ? t("กำลังทำ", "In progress") : t("รอดำเนินการ", "Pending")}</Badge>
                          <Link href={`/me/assessment/${current.id}?g=${g.key}`} className="btn btn-primary">{editable ? (done ? t("ทำต่อ", "Continue") : t("เริ่มประเมิน", "Get Started")) : t("ดู", "View")}</Link>
                        </div>
                      </div>
                    </Card>
                  </div>
                );
              })}
              <div>
                <div className="bold">KPI</div><div className="xs muted" style={{ marginBottom: 8 }}>{t("ผลลัพธ์ของงาน (Key Performance Indicators)", "Work results (Key Performance Indicators)")}</div>
                <Card>
                  <div className="row" style={{ gap: 16 }}>
                    <span className="icon-tile tone-green"><BarChart3 /></span>
                    <div className="grow"><h3 style={{ fontSize: 16, fontWeight: 800 }}>KPI Self-Review</h3><div className="muted small">{t(`ประเมินตนเอง ${current.kpis.length} ตัวชี้วัด`, `Self-rate ${current.kpis.length} KPIs`)}</div></div>
                    <Link href={`/me/assessment/${current.id}?g=KPI`} className="btn btn-primary">{editable ? t("ประเมิน KPI", "Rate KPIs") : t("ดู", "View")}</Link>
                  </div>
                </Card>
              </div>
            </>
          )}
        </>
      ) : (
        <Card title={t("ประวัติการประเมิน", "Assessment History")}>
          {completed.length ? (
            <div className="table-wrap"><table className="t">
              <thead><tr><th>{t("รอบ", "Cycle")}</th><th>{t("ช่วงเวลา", "Period")}</th><th>{t("สถานะ", "Status")}</th><th>{t("คะแนนสมรรถนะ", "Competency")}</th><th>KPI</th><th>{t("คะแนนรวม", "Final")}</th><th /></tr></thead>
              <tbody>{completed.map((a) => (
                <tr key={a.id}>
                  <td><b>{a.cycle.name}</b></td><td className="muted">{fmtDate(a.cycle.startDate, lang)} – {fmtDate(a.cycle.endDate, lang)}</td>
                  <td><StatusBadge status={a.status} lang={lang} /></td><td><b>{num(a.competencyScore)}</b></td><td>{num(a.kpiScore)}</td><td><b style={{ color: "var(--primary)" }}>{num(a.finalScore)}</b> / 4</td>
                  <td className="right"><Link href={`/me/assessment/${a.id}`} className="link">{t("ดูผล", "View result")} →</Link></td>
                </tr>
              ))}</tbody>
            </table></div>
          ) : <Empty title={t("ยังไม่มีประวัติ", "No history yet")} icon={<ClipboardCheck />} />}
        </Card>
      )}
    </>
  );
}
