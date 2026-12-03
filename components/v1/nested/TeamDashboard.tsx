"use client";

// Original (v1 nested) manager dashboard, fed by real team data (lib/v1team.ts).
import Link from "next/link";
import type { CSSProperties } from "react";
import { useLanguage } from "@/components/v1/providers";
import type { V1TeamData } from "@/lib/v1team";

const copy = {
  teamDashboard: { en: "Team Dashboard", th: "แดชบอร์ดทีม" },
  subtitle: { en: "A quick overview of your team's assessment, competency, and learning progress.", th: "ภาพรวมการประเมิน สมรรถนะ และความคืบหน้าการเรียนรู้ของทีม" },
  assessmentCompletion: { en: "Team Assessment Completion", th: "ความคืบหน้าการประเมินทีม" },
  averageScore: { en: "Team Average Score", th: "คะแนนเฉลี่ยของทีม" },
  needsAttention: { en: "Needs Attention", th: "สิ่งที่ต้องติดตาม" },
  viewDetails: { en: "View Details", th: "ดูรายละเอียด" },
  viewAll: { en: "View All", th: "ดูทั้งหมด" },
  gapOverview: { en: "Team Gap Overview", th: "ภาพรวมช่องว่างของทีม" },
  learningProgress: { en: "Team Learning Progress", th: "ความคืบหน้าการเรียนรู้ของทีม" },
  totalAreas: { en: "Competency ratings:", th: "จำนวนผลประเมินสมรรถนะ:" },
  upcomingActions: { en: "Upcoming Team Actions", th: "กิจกรรมทีมที่กำลังจะมาถึง" },
  quickInsights: { en: "Quick Insights", th: "ข้อมูลเชิงลึก" },
  pendingEvaluation: { en: "Pending Evaluation", th: "รอการประเมิน" },
  overdueIdp: { en: "Overdue IDP", th: "IDP เกินกำหนด" },
  employeesSuffix: { en: "Employees", th: "คน" },
  ofTeam: { en: "of team", th: "ของทีม" },
  bestTeam: { en: "Best Performing Group", th: "กลุ่มที่ทำผลงานดีที่สุด" },
  highestGap: { en: "Highest Gap Area", th: "สมรรถนะที่มีช่องว่างสูงสุด" },
  max: { en: "Max:", th: "สูงสุด:" },
};

function PanelTitle({ title, href, linkLabel }: { title: string; href: string; linkLabel: string }) {
  return (
    <div className="team-panel-title">
      <h2>{title}</h2>
      <Link href={href}>{linkLabel}</Link>
    </div>
  );
}

const dateParts = (iso: string | null) => {
  if (!iso) return ["—", ""];
  const d = new Date(iso);
  return [d.toLocaleDateString("en-GB", { month: "short" }).toUpperCase(), String(d.getDate())];
};

export function TeamDashboard({ data }: { data: V1TeamData }) {
  const { language } = useLanguage();
  const t = (key: keyof typeof copy) => copy[key][language];
  const th = language === "th";
  const s = data.status;
  const b = data.gapBuckets;
  const maxBucket = Math.max(1, b.high, b.medium, b.meets, b.above);
  const axis = [maxBucket, Math.round((maxBucket * 3) / 4), Math.round(maxBucket / 2), Math.round(maxBucket / 4), 0];
  const members = data.totals.members || 1;

  const metrics = [
    { label: copy.assessmentCompletion, value: `${data.totals.completion}%`, note: `${s.completed} of ${s.total} completed`, icon: "▣", color: "blue", progress: data.totals.completion },
    { label: copy.averageScore, value: data.totals.avgScore ? `${data.totals.avgScore.toFixed(1)} / 4` : "– / 4", note: th ? "คะแนนรวมเฉลี่ย (ล่าสุด)" : "Average final score", icon: "☆", color: "blue" },
    { label: { en: "Team Gap", th: "ช่องว่างสมรรถนะทีม" }, value: String(b.high), note: th ? "Gap ≥2 ระดับ" : "High gaps (≥2 levels)", icon: "△", color: "red" },
    { label: copy.learningProgress, value: `${data.totals.learningAvg}%`, note: th ? "ความคืบหน้าหลักสูตรเฉลี่ย" : "Avg. course progress", icon: "▤", color: "green", progress: data.totals.learningAvg },
    { label: copy.needsAttention, value: String(data.attention.length), note: th ? "พนักงาน" : "Employees", icon: "⚠", color: "yellow" },
  ];

  const [mgrMon, mgrDay] = dateParts(data.managerDue);
  const [selfMon, selfDay] = dateParts(data.selfDue);

  return (
    <div className="team-dashboard">
      <header className="team-dashboard-header">
        <div>
          <span className="team-eyebrow">MANAGER WORKSPACE{data.cycleName ? ` · ${data.cycleName}` : ""}</span>
          <h1>{t("teamDashboard")}</h1>
          <p>{t("subtitle")}</p>
        </div>
        <Link className="team-primary-button" href="/team/assessment">{th ? "ประเมินทีม" : "Evaluate Team"} <span aria-hidden="true">↗</span></Link>
      </header>

      <section className="team-metrics" aria-label={t("teamDashboard")}>
        {metrics.map((metric) => (
          <article className={`team-metric-card ${metric.color}`} key={metric.label.en}>
            <div className="team-metric-heading">
              <h2>{metric.label[language]}</h2>
              <span className="team-metric-icon" aria-hidden="true">{metric.icon}</span>
            </div>
            <strong className="team-metric-value">{metric.value}</strong>
            <p>{metric.note}</p>
            {metric.progress !== undefined && <div className="team-progress-track"><span style={{ width: `${metric.progress}%` }} /></div>}
          </article>
        ))}
      </section>

      <section className="team-primary-grid">
        <article className="team-panel completion-panel">
          <PanelTitle title={t("assessmentCompletion")} href="/team/assessment" linkLabel={t("viewDetails")} />
          <div className="team-progress-list">
            {data.teams.map((team) => (
              <div className="team-progress-item" key={team.name}>
                <div className="team-progress-label"><strong>{team.name}</strong><span>{team.completedOf} <b>{team.completion}%</b></span></div>
                <div className="team-progress-track"><span className="blue" style={{ width: `${team.completion}%` }} /></div>
              </div>
            ))}
          </div>
        </article>

        <article className="team-panel score-panel">
          <PanelTitle title={t("averageScore")} href="/team/competency" linkLabel={t("viewDetails")} />
          <div className="team-score-chart">
            <div className="team-score-axis" aria-hidden="true"><span>4</span><span>3</span><span>2</span><span>1</span><span>0</span></div>
            <div className="team-score-bars">
              {data.teams.map((team) => <div className="team-score-column" key={team.name}><span className={`team-score-bar ${team.scoreValue && team.scoreValue < 3 ? "yellow" : "blue"}`} style={{ height: `${team.scoreValue * 25}%` }} /><span>{team.name}</span></div>)}
            </div>
            <span className="team-score-max">{t("max")} 4</span>
          </div>
          <p className="team-score-legend">{data.teams.map((team, i) => <span key={team.name}>{i ? " " : ""}{team.name}: <b className={team.scoreValue && team.scoreValue < 3 ? "warning-text" : undefined}>{team.score.replace(" / ", "/")}</b></span>)}</p>
        </article>

        <article className="team-panel attention-panel">
          <PanelTitle title={t("needsAttention")} href="/team/members" linkLabel={t("viewAll")} />
          <div className="team-attention-list">
            {data.attention.map((person, index) => {
              const tone = person.learningStatus === "Behind" ? "red" : "orange";
              const detail = person.learningStatus === "Behind" ? (th ? "การเรียนล่าช้า" : "Learning behind")
                : person.learningStatus === "At Risk" ? (th ? "การเรียนเสี่ยงล่าช้า" : "Learning at risk")
                : person.idpStatus === "Not Started" ? (th ? "ยังไม่มี IDP" : "No IDP yet")
                : (th ? `Gap ${person.gaps} สมรรถนะ` : `${person.gaps} competency gaps`);
              return (
                <Link className="team-attention-row" href={`/team/members/${person.id}`} key={person.id}>
                  <span className={`team-avatar ${["blue", "green", "purple", "orange", "red"][index % 5]}`}>{person.name[0]}</span>
                  <span className="team-person-info"><strong>{person.name}</strong><small>{person.team} — {detail}</small></span>
                  <span className={`team-status ${tone}`}>{person.idpStatus === "Not Started" ? (th ? "เริ่ม IDP" : "Start IDP") : (th ? "ติดตาม" : "Follow Up")}</span>
                </Link>
              );
            })}
            {!data.attention.length && <p className="team-score-legend">{th ? "ไม่มีพนักงานที่ต้องติดตามเป็นพิเศษ" : "Nobody needs special attention right now."}</p>}
          </div>
        </article>
      </section>

      <section className="team-secondary-grid">
        <article className="team-panel gap-panel">
          <PanelTitle title={t("gapOverview")} href="/team/competency" linkLabel={t("viewDetails")} />
          <div className="team-gap-chart">
            <div className="team-gap-axis" aria-hidden="true">{axis.map((v, i) => <span key={i}>{v}</span>)}</div>
            <div className="team-gap-columns">
              {[[b.high, th ? "Gap ≥2" : "High Gap", "orange"], [b.medium, "Gap 1", "yellow"], [b.meets, th ? "ตรงเกณฑ์" : "Meets", "blue"], [b.above, th ? "สูงกว่า" : "Above", "green"]].map(([count, name, color]) => (
                <div className="team-gap-column" key={String(name)} style={{ "--bar-height": `${(Number(count) / maxBucket) * 100}%` } as CSSProperties}>
                  <strong>{count}</strong>
                  <span className={`team-gap-bar ${color}`} style={{ height: `${(Number(count) / maxBucket) * 100}%` }} />
                  <small>{name}</small>
                </div>
              ))}
            </div>
          </div>
          <div className="team-gap-legend"><span><i className="orange" />Gap ≥2: <b>{b.high}</b></span><span><i className="yellow" />Gap 1: <b>{b.medium}</b></span><span><i className="blue" />{th ? "ตรงเกณฑ์" : "Meets"}: <b>{b.meets}</b></span><span><i className="green" />{th ? "สูงกว่า" : "Above"}: <b>{b.above}</b></span></div>
          <p className="team-total-areas">{t("totalAreas")} <strong>{b.total}</strong></p>
        </article>

        <article className="team-panel learning-panel">
          <PanelTitle title={t("learningProgress")} href="/team/learning" linkLabel={t("viewDetails")} />
          <div className="team-progress-list">
            {data.teams.map((team, i) => (
              <div className="team-progress-item" key={team.name}>
                <div className="team-progress-label"><strong>{team.name}</strong><span>{team.learningOf} <b>{team.learning}%</b></span></div>
                <div className="team-progress-track"><span className={["blue", "green", "purple", "orange"][i % 4]} style={{ width: `${team.learning}%` }} /></div>
              </div>
            ))}
          </div>
        </article>
      </section>

      <section className="team-bottom-grid">
        <article className="team-panel actions-panel">
          <PanelTitle title={t("upcomingActions")} href="/team/assessment" linkLabel={t("viewAll")} />
          <Link className="team-action-row" href="/team/assessment"><span className="team-action-date">{mgrMon}<br /><b>{mgrDay}</b></span><span><strong>{th ? "รอคุณประเมิน" : "Pending Evaluations"}</strong><small>{s.pending} {th ? "คน" : "employees"}</small></span><em>{th ? "กำหนดหัวหน้า" : "Manager due"}</em></Link>
          <Link className="team-action-row" href="/team/idp"><span className="team-action-date orange-bg">{selfMon}<br /><b>{selfDay}</b></span><span><strong>{th ? "หลักฐาน IDP รอตรวจ" : "IDP Evidence Reviews"}</strong><small>{data.pendingEvidence} {th ? "รายการ" : "items"}</small></span><em className="orange-pill">{th ? "ต้องตรวจสอบ" : "Review now"}</em></Link>
        </article>

        <article className="team-panel insights-panel">
          <PanelTitle title={t("quickInsights")} href="/team/competency" linkLabel={t("viewDetails")} />
          <div className="team-insight-row"><span className="insight-spark">✦</span><span><small>{t("bestTeam")}</small><strong>{data.insights.bestTeam ? `${data.insights.bestTeam.name} — ${data.insights.bestTeam.score}` : "—"}</strong></span></div>
          <div className="team-insight-row"><span className="insight-alert">⌁</span><span><small>{t("highestGap")}</small><strong>{data.insights.weakest ? `${data.insights.weakest.name} — ${data.insights.weakest.average}%` : "—"}</strong></span></div>
        </article>

        <article className="team-panel team-ring-card">
          <h2>{t("pendingEvaluation")}</h2>
          <div className="team-ring" style={{ "--ring-value": `${Math.round((s.pending / members) * 100)}%`, "--ring-color": "#0872ff" } as CSSProperties}><strong>{s.pending}</strong></div>
          <small>{t("employeesSuffix")}</small><p>{Math.round((s.pending / members) * 100)}% {t("ofTeam")}</p>
        </article>
        <article className="team-panel team-ring-card">
          <h2>{t("overdueIdp")}</h2>
          <div className="team-ring orange-ring" style={{ "--ring-value": `${Math.round((data.overdueIdp / members) * 100)}%`, "--ring-color": "#ff613f" } as CSSProperties}><strong>{data.overdueIdp}</strong></div>
          <small>{t("employeesSuffix")}</small><p>{Math.round((data.overdueIdp / members) * 100)}% {t("ofTeam")}</p>
        </article>
      </section>
    </div>
  );
}
