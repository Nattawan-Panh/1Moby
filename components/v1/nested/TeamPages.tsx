"use client";

// Original (v1 nested) manager team pages, now fed by real team data (lib/v1team.ts).
import Link from "next/link";
import { useMemo, useState, type ReactNode } from "react";
import { useLanguage } from "@/components/v1/providers";
import type { V1TeamData } from "@/lib/v1team";

const text = {
  assessment: { en: "Team Assessment", th: "การประเมินทีม" },
  competency: { en: "Team Competency Profile", th: "โปรไฟล์สมรรถนะทีม" },
  idp: { en: "Team IDP", th: "IDP ของทีม" },
  learning: { en: "Team Learning", th: "การเรียนรู้ของทีม" },
  assessDescription: { en: "Monitor assessment completion, compare team performance, and follow up on actions.", th: "ติดตามผลการประเมิน เปรียบเทียบผลงานของทีม และติดตามงานที่ต้องดำเนินการ" },
  competencyDescription: { en: "Compare competency strengths and development gaps across your teams.", th: "เปรียบเทียบจุดแข็งและช่องว่างการพัฒนาสมรรถนะในแต่ละทีม" },
  idpDescription: { en: "View and manage Individual Development Plans for employees in your team.", th: "ดูและจัดการแผนพัฒนารายบุคคลของพนักงานในทีม" },
  learningDescription: { en: "Track and support your team's learning progress and next steps.", th: "ติดตามและสนับสนุนความคืบหน้าการเรียนรู้และขั้นตอนถัดไปของทีม" },
  completion: { en: "Team Assessment Completion", th: "ความคืบหน้าการประเมินทีม" },
  averageScore: { en: "Team Average Score", th: "คะแนนเฉลี่ยของทีม" },
  gapRatio: { en: "Team Gap", th: "ช่องว่างของทีม" },
  learningProgress: { en: "Team Learning Progress", th: "ความคืบหน้าการเรียนรู้ของทีม" },
  needsAttention: { en: "Needs Attention", th: "สิ่งที่ต้องติดตาม" },
  teams: { en: "Groups", th: "กลุ่ม" },
  members: { en: "Total Members", th: "สมาชิกทั้งหมด" },
  idpCreated: { en: "IDP Created", th: "สร้าง IDP แล้ว" },
  inProgress: { en: "In Progress", th: "กำลังดำเนินการ" },
  notStarted: { en: "Not Started", th: "ยังไม่เริ่ม" },
  activeLearners: { en: "Active Learners", th: "ผู้เรียนที่กำลังเรียน" },
  coursesInProgress: { en: "Courses in Progress", th: "หลักสูตรที่กำลังเรียน" },
  avgCourseProgress: { en: "Avg. Course Progress", th: "ความคืบหน้าหลักสูตรเฉลี่ย" },
  overdueLearning: { en: "Behind / At Risk", th: "ล่าช้า / เสี่ยง" },
  viewAll: { en: "View All", th: "ดูทั้งหมด" },
  viewDetails: { en: "View Details", th: "ดูรายละเอียด" },
  searchTeam: { en: "Search group...", th: "ค้นหากลุ่ม..." },
  searchEmployee: { en: "Search employee...", th: "ค้นหาพนักงาน..." },
  allTeams: { en: "All Groups", th: "ทุกกลุ่ม" },
  allStatuses: { en: "All Statuses", th: "ทุกสถานะ" },
  export: { en: "Export", th: "ส่งออก" },
  overview: { en: "Team Performance Overview", th: "ภาพรวมผลงานทีม" },
  team: { en: "Group", th: "กลุ่ม" },
  assessmentCompletion: { en: "Assessment Completion", th: "การประเมินเสร็จสิ้น" },
  avgScore: { en: "Avg Score", th: "คะแนนเฉลี่ย" },
  gap: { en: "Team Gap", th: "ช่องว่างทีม" },
  learningColumn: { en: "Learning Progress", th: "ความคืบหน้าการเรียน" },
  competencyOverview: { en: "Competency Profile Overview", th: "ภาพรวมโปรไฟล์สมรรถนะ" },
  competencyArea: { en: "Competency Area", th: "ด้านสมรรถนะ" },
  distribution: { en: "Meets / Gap 1 / Gap ≥2", th: "ตรงเกณฑ์ / ต่ำกว่า 1 / ต่ำกว่า ≥2" },
  level: { en: "Level", th: "ระดับ" },
  heatmap: { en: "Competency Heatmap", th: "แผนภาพสมรรถนะ" },
  scorePerTeam: { en: "Avg score (% of 4) per group", th: "คะแนนเฉลี่ย (% ของ 4) รายกลุ่ม" },
  strong: { en: "Strong (≥70%)", th: "แข็งแกร่ง (≥70%)" },
  medium: { en: "Medium (40–69%)", th: "ปานกลาง (40–69%)" },
  low: { en: "Gap (<40%)", th: "ช่องว่าง (<40%)" },
  insights: { en: "Insights & Recommendations", th: "ข้อมูลเชิงลึกและคำแนะนำ" },
  strength: { en: "Strength to Leverage", th: "จุดแข็งที่ควรต่อยอด" },
  focus: { en: "Focus Area", th: "ด้านที่ควรเร่งพัฒนา" },
  comparison: { en: "Group Comparison", th: "เปรียบเทียบกลุ่ม" },
  avgUpdated: { en: "Averages use each member's latest completed assessment (manager score).", th: "ค่าเฉลี่ยคำนวณจากผลประเมินล่าสุดที่เสร็จสมบูรณ์ของสมาชิกแต่ละคน (คะแนนหัวหน้า)" },
  idpOverview: { en: "Team IDP Overview", th: "ภาพรวม IDP ของทีม" },
  employee: { en: "Employee", th: "พนักงาน" },
  idpStatus: { en: "IDP Status", th: "สถานะ IDP" },
  focusAreas: { en: "Top Focus Areas", th: "ด้านที่มุ่งเน้น" },
  targetGap: { en: "Competency Gap", th: "สัดส่วน Gap" },
  progress: { en: "Progress", th: "ความคืบหน้า" },
  milestone: { en: "Next Milestone", th: "เป้าหมายถัดไป" },
  lastUpdate: { en: "Last Evidence", th: "หลักฐานล่าสุด" },
  completed: { en: "Completed", th: "เสร็จสิ้น" },
  allMembers: { en: "All Members", th: "สมาชิกทั้งหมด" },
  active: { en: "Active", th: "กำลังดำเนินการ" },
  atRisk: { en: "At Risk", th: "เสี่ยงล่าช้า" },
  courses: { en: "Courses in Progress", th: "หลักสูตรที่กำลังเรียน" },
  overallProgress: { en: "Overall Progress", th: "ความคืบหน้าโดยรวม" },
  nextLearning: { en: "Next Learning", th: "หลักสูตรถัดไป" },
  status: { en: "Status", th: "สถานะ" },
  completedCourses: { en: "Completed Courses", th: "หลักสูตรที่เรียนจบ" },
  pendingPostTests: { en: "Pending Post-tests", th: "แบบทดสอบหลังเรียนที่รอดำเนินการ" },
  certificatesEarned: { en: "Certificates Earned", th: "ใบรับรองที่ได้รับ" },
  atRiskLearners: { en: "At-Risk Learners", th: "ผู้เรียนที่เสี่ยงล่าช้า" },
  competencyAreas: { en: "Competency ratings:", th: "จำนวนผลประเมินสมรรถนะ:" },
};

function useCopy() {
  const { language } = useLanguage();
  return (key: keyof typeof text) => text[key][language];
}

function PageHeading({ title, description, action }: { title: string; description: string; action?: ReactNode }) {
  return (
    <header className="manager-team-heading">
      <div className="manager-team-heading-title">
        <Link href="/team/dashboard" aria-label="Back to manager dashboard">‹</Link>
        <div><h1>{title}</h1><p>{description}</p></div>
      </div>
      {action}
    </header>
  );
}

function Metric({ label, value, note, color = "blue", icon }: { label: string; value: string; note: string; color?: string; icon: string }) {
  return (
    <article className={`manager-team-metric ${color}`}>
      <div className="manager-team-metric-head"><h2>{label}</h2><span>{icon}</span></div>
      <strong>{value}</strong>
      <small>{note}</small>
      <div className="manager-team-metric-track"><span /></div>
    </article>
  );
}

function ExportButton({ rows, name }: { rows: Array<Record<string, string | number>>; name: string }) {
  const t = useCopy();
  const exportCsv = () => {
    const headers = Object.keys(rows[0] ?? {});
    const csv = [headers.join(","), ...rows.map((row) => headers.map((header) => `"${String(row[header] ?? "").replaceAll('"', '""')}"`).join(","))].join("\r\n");
    const url = URL.createObjectURL(new Blob(["﻿" + csv], { type: "text/csv;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = `${name}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };
  return <button className="manager-team-tool" type="button" onClick={exportCsv} disabled={!rows.length}>⇩ <span>{t("export")}</span></button>;
}

function CycleChip({ data }: { data: V1TeamData }) {
  return data.cycleName ? <span className="manager-team-tool">▦ <span>{data.cycleName}</span></span> : null;
}

function ProgressBar({ value, color = "blue" }: { value: number; color?: string }) {
  return <div className="manager-team-bar"><span className={color} style={{ width: `${Math.max(0, Math.min(100, value))}%` }} /></div>;
}

function TeamAvatar({ initial, color }: { initial: string; color: string }) {
  return <span className={`manager-team-avatar ${color}`}>{initial}</span>;
}

const fmtDue = (iso: string | null, lang: string) =>
  iso ? new Date(iso).toLocaleDateString(lang === "th" ? "th-TH" : "en-GB", { day: "numeric", month: "short" }) : "—";

/* ------------------------------------------------------------------ */

export function TeamAssessmentPage({ data, memberTable }: { data: V1TeamData; memberTable: ReactNode }) {
  const t = useCopy();
  const { language } = useLanguage();
  const [query, setQuery] = useState("");
  const [teamFilter, setTeamFilter] = useState("all");
  const teams = data.teams;
  const visibleTeams = useMemo(() => teams.filter((team) => team.name.toLowerCase().includes(query.toLowerCase()) && (teamFilter === "all" || team.name === teamFilter)), [teams, query, teamFilter]);
  const attention = teams
    .flatMap((team) => [
      team.completion < 70 && { team: team.name, note: language === "th" ? "ประเมินเสร็จต่ำกว่า 70%" : "Assessment completion is below 70%", tag: `${language === "th" ? "เสร็จ" : "Completion"}: ${team.completion}%`, color: "yellow", value: team.completion },
      team.scoreValue > 0 && team.scoreValue < 3 && { team: team.name, note: language === "th" ? "คะแนนเฉลี่ยต่ำกว่า 3 / 4" : "Average score is below 3 / 4", tag: `${language === "th" ? "คะแนน" : "Score"}: ${team.score}`, color: "red", value: team.scoreValue * 25 },
      team.gap > 30 && { team: team.name, note: language === "th" ? "Gap ของทีมเกิน 30%" : "Team gap is above 30%", tag: `Gap: ${team.gap}%`, color: "purple", value: team.gap },
    ])
    .filter(Boolean) as { team: string; note: string; tag: string; color: string; value: number }[];
  const b = data.gapBuckets;
  const maxBucket = Math.max(1, b.high, b.medium, b.meets, b.above);
  const s = data.status;

  return (
    <div className="manager-team-page">
      <PageHeading title={t("assessment")} description={t("assessDescription")} action={<div className="manager-team-heading-tools"><CycleChip data={data} /><ExportButton name="team-assessment" rows={data.members.map((m) => ({ employee: m.name, code: m.code, group: m.team, status: m.assessmentStatus, finalScore: m.finalScore ?? "", gaps: m.gaps }))} /></div>} />
      <section className="manager-team-metrics five">
        <Metric label={t("completion")} value={`${data.totals.completion}%`} note={`${s.completed} of ${s.total} completed`} icon="▣" />
        <Metric label={t("averageScore")} value={data.totals.avgScore ? `${data.totals.avgScore.toFixed(1)} / 4` : "– / 4"} note={language === "th" ? "คะแนนรวมเฉลี่ย (ล่าสุด)" : "Average final score (latest)"} color="green" icon="☆" />
        <Metric label={t("gapRatio")} value={`${data.totals.gapRatio}%`} note={language === "th" ? "สัดส่วนสมรรถนะที่ต่ำกว่าเกณฑ์" : "Competency gap ratio"} color="purple" icon="◎" />
        <Metric label={t("learningProgress")} value={`${data.totals.learningAvg}%`} note={language === "th" ? "ความคืบหน้าการเรียนเฉลี่ย" : "Average learning progress"} color="orange" icon="▤" />
        <Metric label={t("needsAttention")} value={String(s.pending)} note={language === "th" ? "รอคุณประเมิน" : "Awaiting your evaluation"} color="red" icon="⚠" />
      </section>

      {memberTable}

      <section className="manager-assessment-layout">
        <article className="manager-team-card manager-performance-card">
          <div className="manager-team-card-title"><h2>{t("overview")}</h2><div className="manager-team-controls"><input aria-label={t("searchTeam")} placeholder={t("searchTeam")} value={query} onChange={(event) => setQuery(event.target.value)} /><select aria-label={t("allTeams")} value={teamFilter} onChange={(event) => setTeamFilter(event.target.value)}><option value="all">{t("allTeams")}</option>{teams.map((team) => <option key={team.name}>{team.name}</option>)}</select></div></div>
          <div className="manager-team-table-scroll"><table className="manager-team-table manager-performance-table"><thead><tr><th>{t("team")}</th><th>{t("assessmentCompletion")}</th><th>{t("avgScore")}</th><th>{t("gap")}</th><th>{t("learningColumn")}</th><th /></tr></thead><tbody>
            {visibleTeams.map((team) => <tr key={team.name}><td><div className="manager-team-identity"><TeamAvatar initial={team.initial} color={team.color} /><span><strong>{team.name}</strong><small>{team.members} {language === "th" ? "คน" : "members"}</small></span></div></td><td><div className="manager-team-value-bar"><ProgressBar value={team.completion} color={team.completion < 65 ? "red" : team.completion < 75 ? "orange" : "blue"} /><b className={team.completion < 65 ? "red-text" : ""}>{team.completion}%</b></div></td><td><b className={team.scoreValue && team.scoreValue < 3 ? "orange-text" : "green-text"}>{team.score}</b></td><td><div className="manager-team-value-bar"><ProgressBar value={team.gap} color={team.gap > 35 ? "red" : team.gap > 28 ? "orange" : "green"} /><b className={team.gap > 35 ? "red-text" : "green-text"}>{team.gap}%</b></div></td><td><div className="manager-team-value-bar"><ProgressBar value={team.learning} color="orange" /><b className="orange-text">{team.learning}%</b></div></td><td><Link href="/team/competency" aria-label={`View ${team.name}`}>›</Link></td></tr>)}
            {!visibleTeams.length && <tr><td colSpan={6}>{language === "th" ? "ไม่มีข้อมูล" : "No data"}</td></tr>}
          </tbody></table></div>
        </article>
        <article className="manager-team-card manager-attention-card">
          <div className="manager-team-card-title"><h2>{t("needsAttention")}</h2><Link href="/team/members">{t("viewAll")}</Link></div>
          {attention.length ? attention.slice(0, 4).map((item, i) => <div className="manager-team-alert" key={`${item.team}-${i}`}><div className="manager-team-alert-title"><TeamAvatar initial={item.team[0]} color={item.color} /><span><strong>{item.team}</strong><small>{item.note}</small></span><b>›</b></div><div className="manager-team-alert-foot"><ProgressBar value={item.value} color="red" /><em className={item.color}>{item.tag}</em></div></div>)
            : <p className="manager-team-footnote">{language === "th" ? "ไม่มีกลุ่มที่ต้องติดตามเป็นพิเศษ" : "No group needs special attention."}</p>}
          <Link className="manager-team-outline-button" href="/team/members">{t("viewAll")}</Link>
        </article>
      </section>

      <section className="manager-assessment-lower">
        <article className="manager-team-card">
          <div className="manager-team-card-title"><h2>{t("completion")}</h2></div>
          {teams.map((team) => <div className="manager-team-mini-progress" key={team.name}><div><strong>{team.name}</strong><b className={team.completion < 75 ? "orange-text" : "blue-text"}>{team.completedOf} · {team.completion}%</b></div><ProgressBar value={team.completion} color={team.completion < 65 ? "red" : team.completion < 75 ? "orange" : "blue"} /></div>)}
        </article>
        <article className="manager-team-card manager-chart-card">
          <div className="manager-team-card-title"><h2>{t("averageScore")}</h2><Link href="/team/competency">{t("viewDetails")}</Link></div><small className="manager-chart-note">Max: 4</small>
          <div className="manager-simple-chart">{teams.map((team) => <div className="manager-simple-column" key={team.name}><span className={team.color} style={{ height: `${team.scoreValue * 25}%` }} /><small>{team.name}</small></div>)}</div>
        </article>
        <article className="manager-team-card manager-chart-card">
          <div className="manager-team-card-title"><h2>{t("gap")}</h2><Link href="/team/competency">{t("viewDetails")}</Link></div><div className="manager-simple-chart gap-bars">{[b.high, b.medium, b.meets, b.above].map((value, index) => <div className="manager-simple-column" key={index}><span className={["orange", "yellow", "blue", "green"][index]} style={{ height: `${(value / maxBucket) * 100}%` }} /><small>{(language === "th" ? ["Gap ≥2", "Gap 1", "ตรงเกณฑ์", "สูงกว่า"] : ["Gap ≥2", "Gap 1", "Meets", "Above"])[index]} ({value})</small></div>)}</div><p className="manager-chart-note">{t("competencyAreas")} {b.total}</p>
        </article>
        <article className="manager-team-card manager-assessment-status"><h2>{language === "th" ? "สถานะการประเมิน" : "Assessment Status"}</h2><div className="manager-status-grid">{[[s.completed, language === "th" ? "ประเมินเสร็จ" : "Completed Evaluation", "green"], [s.pending, language === "th" ? "รอหัวหน้าประเมิน" : "Pending Evaluation", "blue"], [s.overdue, language === "th" ? "เลยกำหนดประเมินตนเอง" : "Overdue Self-assessment", "red"], [s.notStarted, language === "th" ? "ยังไม่เริ่ม" : "Not Started", "gray"]].map(([value, label, color]) => <div className={String(color)} key={String(label)}><strong>{value}</strong><small>{label}</small></div>)}</div></article>
      </section>

      <section className="manager-assessment-bottom">
        <article className="manager-team-card"><div className="manager-team-card-title"><h2>{language === "th" ? "งานประเมินที่กำลังจะถึง" : "Upcoming Assessment Actions"}</h2></div>
          <div className="manager-team-action"><span>{fmtDue(data.managerDue, language)}</span><div><strong>{language === "th" ? "รอคุณประเมิน" : "Pending Evaluations"}</strong><small>{s.pending} {language === "th" ? "คน" : "employees"}</small></div><em>{language === "th" ? "กำหนดหัวหน้าประเมิน" : "Manager due"}</em></div>
          <div className="manager-team-action"><span>{fmtDue(data.selfDue, language)}</span><div><strong>{language === "th" ? "ยังไม่ส่งแบบประเมินตนเอง" : "Self-assessments outstanding"}</strong><small>{s.notStarted + s.inSelf} {language === "th" ? "คน" : "employees"}</small></div><em>{language === "th" ? "กำหนดประเมินตนเอง" : "Self due"}</em></div>
        </article>
        <article className="manager-team-card"><h2>{t("insights")}</h2>
          <div className="manager-team-insight"><b>✦</b><span><small>{language === "th" ? "กลุ่มที่คะแนนดีที่สุด" : "Best Performing Group"}</small><strong>{data.insights.bestTeam ? `${data.insights.bestTeam.name} — ${data.insights.bestTeam.score}` : "—"}</strong></span></div>
          <div className="manager-team-insight"><b>⌁</b><span><small>{language === "th" ? "สมรรถนะที่ Gap สูงสุด" : "Highest Gap Area"}</small><strong>{data.insights.weakest ? `${data.insights.weakest.name} — ${data.insights.weakest.average}%` : "—"}</strong></span></div>
        </article>
        <article className="manager-team-card"><h2>{language === "th" ? "สรุปการประเมิน" : "Evaluation Summary"}</h2><div className="manager-summary-number">{s.pending} <small>{language === "th" ? "รอประเมิน" : "Pending Evaluation"}</small></div><p>{s.overdue} {language === "th" ? "เลยกำหนด" : "overdue"} · {s.notStarted} {language === "th" ? "ยังไม่เริ่ม" : "not started"}</p></article>
      </section>
    </div>
  );
}

export function TeamCompetencyPage({ data }: { data: V1TeamData }) {
  const t = useCopy();
  const { language } = useLanguage();
  const areas = data.competencyAreas;
  const overall = areas.length ? Math.round(areas.reduce((sum, area) => sum + area.average, 0) / areas.length) : 0;
  const heatColor = (value: number) => (value >= 70 ? "strong" : value >= 40 ? "medium" : "low");
  const assessedTeams = data.teams.filter((team) => team.scoreValue > 0).length;
  const { strongest, weakest, bestTeam } = data.insights;

  return (
    <div className="manager-team-page">
      <PageHeading title={t("competency")} description={t("competencyDescription")} action={<div className="manager-team-heading-tools"><ExportButton name="team-competency" rows={areas.map((a) => ({ competency: a.name, average: `${a.average}%`, ...Object.fromEntries(data.teamNames.map((n, i) => [n, a.values[i] ?? ""])) }))} /></div>} />
      <section className="manager-team-metrics four">
        <Metric label="Top Strength" value={strongest?.name ?? "—"} note={strongest ? `${strongest.average}% avg score` : ""} color="green" icon="☆" />
        <Metric label="Top Gap" value={weakest?.name ?? "—"} note={weakest ? `${weakest.average}% avg score` : ""} color="red" icon="⚠" />
        <Metric label={language === "th" ? "กลุ่มที่มีผลประเมิน" : "Groups Assessed"} value={`${assessedTeams} / ${data.teams.length}`} note={`${data.teams.length ? Math.round((assessedTeams / data.teams.length) * 100) : 0}%`} color="blue" icon="♙" />
        <Metric label="Overall Avg Score" value={`${overall}%`} note={language === "th" ? "เฉลี่ยทุกสมรรถนะ (% ของ 4)" : "All competencies (% of 4)"} color="blue" icon="⌁" />
      </section>
      <section className="manager-competency-layout">
        <article className="manager-team-card manager-competency-table-card">
          <div className="manager-team-card-title"><h2>{t("competencyOverview")}</h2><div className="manager-competency-legend"><span><i className="strong" />{language === "th" ? "ตรงเกณฑ์" : "Meets"}</span><span><i className="medium" />Gap 1</span><span><i className="low" />Gap ≥2</span></div></div>
          <div className="manager-team-table-scroll"><table className="manager-team-table manager-competency-table"><thead><tr><th>{t("competencyArea")}</th><th>{t("distribution")}</th><th>AVG SCORE</th><th>{t("level")}</th></tr></thead><tbody>
            {areas.map((area) => <tr key={area.name}><td><strong>{area.name}</strong></td><td><div className="manager-distribution">{area.distribution.map((width, index) => (width ? <span className={["strong", "medium", "low"][index]} style={{ width: `${width}%` }} key={index}>{width}%</span> : null))}</div></td><td><b className={area.average >= 70 ? "green-text" : "orange-text"}>{area.average}%</b></td><td><em className={`manager-level ${area.level === "Gap" ? "low" : area.level.toLowerCase()}`}>{area.level}</em></td></tr>)}
            {!areas.length && <tr><td colSpan={4}>{language === "th" ? "ยังไม่มีผลประเมินที่เสร็จสมบูรณ์" : "No completed assessments yet"}</td></tr>}
          </tbody></table></div>
          <p className="manager-table-footnote">{t("avgUpdated")}</p>
        </article>
        <article className="manager-team-card manager-heatmap-card">
          <div className="manager-team-card-title"><h2>{t("heatmap")}</h2><small>{t("scorePerTeam")}</small></div>
          <div className="manager-heatmap-scroll"><table className="manager-heatmap"><thead><tr><th />{data.teamNames.map((n) => <th key={n}>{n}</th>)}<th>Overall</th></tr></thead><tbody>
            {areas.map((area) => <tr key={area.name}><th>{area.name}</th>{area.values.map((value, index) => <td key={index}>{value === null ? <span>–</span> : <span className={heatColor(value)}>{value}%</span>}</td>)}<td><span className={heatColor(area.average)}>{area.average}%</span></td></tr>)}
          </tbody></table></div>
          <div className="manager-competency-legend heat-legend"><span><i className="strong" />{t("strong")}</span><span><i className="medium" />{t("medium")}</span><span><i className="low" />{t("low")}</span></div>
        </article>
      </section>
      <article className="manager-team-card manager-recommendation-card"><h2>♧ {t("insights")}</h2><div className="manager-recommendation-grid">
        <div><span className="recommend-icon red">⚠</span><h3>{t("focus")}{weakest ? `: ${weakest.name}` : ""}</h3><p>{weakest ? (language === "th" ? `${weakest.name} มีคะแนนเฉลี่ยต่ำสุดที่ ${weakest.average}% แนะนำให้กำหนดเป้าหมาย IDP และคอร์สเฉพาะด้านให้สมาชิกที่มี Gap` : `${weakest.name} has the lowest average at ${weakest.average}%. Set IDP goals and targeted courses for members with this gap.`) : "—"}</p><Link className="red-text" href="/team/idp"><b>{language === "th" ? "ไปที่ IDP ของทีม →" : "Go to Team IDP →"}</b></Link></div>
        <div><span className="recommend-icon green">☆</span><h3>{t("strength")}</h3><p>{strongest ? (language === "th" ? `${strongest.name} เป็นจุดแข็งของทีมที่ ${strongest.average}% ใช้เป็นฐานสำหรับ Coaching และการสอนงานข้ามทีม` : `${strongest.name} is a team strength at ${strongest.average}%. Use it as a base for coaching and peer training.`) : "—"}</p><b className="green-text">{language === "th" ? "แนะนำ Peer Coaching" : "Recommended Peer Training"}</b></div>
        <div><span className="recommend-icon blue">♙</span><h3>{t("comparison")}</h3><p>{bestTeam ? (language === "th" ? `${bestTeam.name} มีคะแนนเฉลี่ยสูงสุด (${bestTeam.score}) ควรแบ่งปันแนวปฏิบัติที่ดีกับกลุ่มอื่น` : `${bestTeam.name} has the highest average (${bestTeam.score}). Consider sharing best practices with other groups.`) : "—"}</p><b className="blue-text">{language === "th" ? "แนะนำการแบ่งปันความรู้" : "Knowledge Sharing Recommended"}</b></div>
      </div></article>
    </div>
  );
}

export function TeamIdpPage({ data, evidenceSlot }: { data: V1TeamData; evidenceSlot?: ReactNode }) {
  const t = useCopy();
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("all");
  const idpRows = data.idpRows;
  const memberCount = idpRows.length;
  const idpCreatedCount = idpRows.filter((row) => row.status !== "Not Started").length;
  const inProgressCount = idpRows.filter((row) => row.status === "In Progress").length;
  const notStartedCount = idpRows.filter((row) => row.status === "Not Started").length;
  const percentage = (count: number) => (memberCount === 0 ? 0 : Math.round((count / memberCount) * 100));
  const visibleRows = useMemo(() => idpRows.filter((row) => row.name.toLowerCase().includes(query.toLowerCase()) && (status === "all" || row.status === status)), [idpRows, query, status]);
  const exportRows = visibleRows.map(({ name, role, status: rowStatus, areas, gap, progress, milestone, due, updated }) => ({ name, role, status: rowStatus, focusAreas: areas.join("; "), gap, progress, milestone, due, updated }));

  return (
    <div className="manager-team-page">
      <PageHeading title={t("idp")} description={t("idpDescription")} action={<div className="manager-team-heading-tools"><CycleChip data={data} /><ExportButton name="team-idp" rows={exportRows} /></div>} />
      <section className="manager-team-metrics four">
        <Metric label={t("members")} value={String(memberCount)} note={`${memberCount} team members`} icon="♙" />
        <Metric label={t("idpCreated")} value={`${idpCreatedCount} (${percentage(idpCreatedCount)}%)`} note={`${idpCreatedCount} of ${memberCount} members`} color="green" icon="✓" />
        <Metric label={t("inProgress")} value={`${inProgressCount} (${percentage(inProgressCount)}%)`} note={`${inProgressCount} of ${memberCount} members`} color="orange" icon="◷" />
        <Metric label={t("notStarted")} value={`${notStartedCount} (${percentage(notStartedCount)}%)`} note={`${notStartedCount} of ${memberCount} members`} color="red" icon="⚠" />
      </section>
      {evidenceSlot}
      <article className="manager-team-card manager-idp-card">
        <div className="manager-team-card-title"><h2>{t("idpOverview")}</h2><div className="manager-team-controls"><input aria-label={t("searchEmployee")} placeholder={t("searchEmployee")} value={query} onChange={(event) => setQuery(event.target.value)} /><select aria-label={t("allStatuses")} value={status} onChange={(event) => setStatus(event.target.value)}><option value="all">{t("allStatuses")}</option><option>In Progress</option><option>Completed</option><option>Not Started</option></select></div></div>
        <div className="manager-team-table-scroll"><table className="manager-team-table manager-idp-table"><thead><tr><th>{t("employee")}</th><th>{t("idpStatus")}</th><th>{t("focusAreas")}</th><th>{t("targetGap")}</th><th>{t("progress")}</th><th>{t("milestone")}</th><th>{t("lastUpdate")}</th><th /></tr></thead><tbody>
          {visibleRows.map((row, index) => <tr key={row.id}><td><div className="manager-team-identity"><TeamAvatar initial={row.name[0]} color={["blue", "green", "purple", "orange", "red", "yellow", "blue"][index % 7]} /><span><strong>{row.name}</strong><small>{row.role}</small></span></div></td><td><em className={`manager-idp-status ${row.status.toLowerCase().replace(" ", "-")}`}>{row.status}</em></td><td><div className="manager-skill-pills">{row.areas.map((area, areaIndex) => <span className={areaIndex % 2 ? "green" : "blue"} key={area}>{area}</span>)}</div></td><td><b className={row.gap > 25 ? "red-text" : "orange-text"}>{row.gap}%</b></td><td><div className="manager-idp-progress"><ProgressBar value={row.progress} color={row.progress === 100 ? "green" : row.progress === 0 ? "gray" : "orange"} /><b>{row.progress}%</b></div></td><td><strong>{row.milestone || "—"}</strong>{row.due && <small className="manager-due-date">Due: {row.due}</small>}</td><td>{row.updated}</td><td><Link href={`/team/idp/${row.id}`} aria-label={`Open IDP for ${row.name}`}>›</Link></td></tr>)}
        </tbody></table></div>
        <div className="manager-table-pagination"><span>Showing {visibleRows.length} of {memberCount} members</span></div>
      </article>
    </div>
  );
}

export function TeamLearningPage({ data }: { data: V1TeamData }) {
  const t = useCopy();
  const { language } = useLanguage();
  const [tab, setTab] = useState("All Members");
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [sort, setSort] = useState("high-low");
  const [team, setTeam] = useState("all");
  const learners = data.learners;
  const teamRows = useMemo(() => learners.filter((row) => team === "all" || row.team === team), [learners, team]);
  const activeCount = teamRows.filter((row) => row.status !== "Not Started").length;
  const atRiskCount = teamRows.filter((row) => row.status === "At Risk" || row.status === "Behind").length;
  const completedCount = teamRows.filter((row) => row.progress === 100).length;
  const courseCount = teamRows.reduce((sum, row) => sum + row.courses, 0);
  const averageProgress = teamRows.length === 0 ? 0 : Math.round(teamRows.reduce((sum, row) => sum + row.progress, 0) / teamRows.length);
  const visibleRows = useMemo(() => teamRows.filter((row) => (tab === "All Members" || (tab === "Active" && row.status !== "Not Started") || (tab === "At Risk" && (row.status === "At Risk" || row.status === "Behind")) || (tab === "Completed" && row.progress === 100)) && row.name.toLowerCase().includes(query.toLowerCase()) && (statusFilter === "all" || row.status === statusFilter)).sort((a, b) => (sort === "high-low" ? b.progress - a.progress : a.progress - b.progress)), [teamRows, tab, query, statusFilter, sort]);

  return (
    <div className="manager-team-page">
      <PageHeading title={t("learning")} description={t("learningDescription")} action={<div className="manager-team-heading-tools"><label className="manager-team-select"><span aria-hidden="true">▣</span><select value={team} onChange={(event) => setTeam(event.target.value)} aria-label={t("allTeams")}><option value="all">{t("allTeams")}</option>{data.teamNames.map((item) => <option key={item}>{item}</option>)}</select></label><ExportButton name="team-learning" rows={visibleRows.map((row) => ({ name: row.name, progress: row.progress, courses: row.courses, next: row.next, due: row.due, status: row.status }))} /></div>} />
      <section className="manager-team-metrics four">
        <Metric label={t("activeLearners")} value={`${activeCount} / ${teamRows.length}`} note={`${teamRows.length === 0 ? 0 : Math.round((activeCount / teamRows.length) * 100)}% of team`} icon="♙" />
        <Metric label={t("coursesInProgress")} value={String(courseCount)} note={t("coursesInProgress")} color="green" icon="▤" />
        <Metric label={t("avgCourseProgress")} value={`${averageProgress}%`} note={t("avgCourseProgress")} color="purple" icon="♧" />
        <Metric label={t("overdueLearning")} value={String(atRiskCount)} note={t("needsAttention")} color="orange" icon="⚠" />
      </section>
      <article className="manager-team-card manager-learning-card">
        <div className="manager-learning-toolbar"><div className="manager-learning-tabs">{[["All Members", teamRows.length], ["Active", activeCount], ["At Risk", atRiskCount], ["Completed", completedCount]].map(([label, count]) => <button className={tab === label ? "active" : ""} key={label} onClick={() => setTab(String(label))} type="button">{label === "All Members" ? t("allMembers") : label === "Active" ? t("active") : label === "At Risk" ? t("atRisk") : t("completed")} <b>{count}</b></button>)}</div><div className="manager-team-controls"><input aria-label={t("searchEmployee")} placeholder={t("searchEmployee")} value={query} onChange={(event) => setQuery(event.target.value)} /><select aria-label={t("allStatuses")} value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)}><option value="all">{t("allStatuses")}</option><option>On Track</option><option>At Risk</option><option>Behind</option><option>Not Started</option></select><select aria-label="Progress order" value={sort} onChange={(event) => setSort(event.target.value)}><option value="high-low">Progress (High - Low)</option><option value="low-high">Progress (Low - High)</option></select></div></div>
        <div className="manager-team-table-scroll"><table className="manager-team-table manager-learning-table"><thead><tr><th>{t("employee")}</th><th>{t("overallProgress")}</th><th>{t("courses")}</th><th>{t("nextLearning")}</th><th>{t("status")}</th><th /></tr></thead><tbody>
          {visibleRows.map((row, index) => <tr key={row.id}><td><div className="manager-team-identity"><TeamAvatar initial={row.name[0]} color={["purple", "green", "blue", "orange", "red", "gray"][index % 6]} /><span><strong>{row.name}</strong><small>{row.role}</small></span></div></td><td><div className={`manager-learning-progress ${row.progress >= 80 ? "green-text" : row.progress === 0 ? "gray-text" : row.progress < 30 ? "red-text" : "orange-text"}`}><b>{row.progress}%</b><ProgressBar value={row.progress} color={row.progress >= 80 ? "green" : row.progress < 30 ? "red" : "orange"} /></div></td><td><span className="manager-course-count">▤ {row.courses || "—"} {row.courses === 1 ? "course" : "courses"}</span></td><td><div className="manager-next-course"><strong>{row.next}</strong><small>Due: {row.due}</small></div></td><td><em className={`manager-learning-status ${row.status.toLowerCase().replace(" ", "-")}`}>{row.status}</em></td><td><Link href={`/team/members/${row.id}`} aria-label={`Open profile for ${row.name}`}>›</Link></td></tr>)}
        </tbody></table></div>
        <div className="manager-table-pagination"><span>Showing {visibleRows.length} of {teamRows.length} members</span></div>
      </article>
      <section className="manager-learning-summary">{[[t("atRiskLearners"), String(atRiskCount), language === "th" ? "คน" : "employees", "orange"], [t("completedCourses"), String(data.totals.completedCourses), language === "th" ? "คอร์ส" : "courses", "blue"], [t("pendingPostTests"), String(data.totals.pendingPostTests), language === "th" ? "คน" : "learners", "purple"], [t("certificatesEarned"), String(data.totals.certificates), language === "th" ? "ใบ" : "certificates", "green"]].map(([label, value, unit, color]) => <article className={color} key={label}><span>{label}</span><b>{value}</b><small>{unit}</small></article>)}</section>
    </div>
  );
}

export function TeamMembersPage({ data }: { data: V1TeamData }) {
  const { language } = useLanguage();
  const [query, setQuery] = useState("");
  const employees = useMemo(
    () => data.members.filter((employee) => `${employee.name} ${employee.role} ${employee.team} ${employee.code}`.toLowerCase().includes(query.toLowerCase())),
    [data.members, query],
  );
  const th = language === "th";

  return (
    <div className="manager-team-page">
      <header className="manager-team-heading">
        <div>
          <h1>{th ? "สมาชิกในทีม" : "Team Members"}</h1>
          <p>{th ? "รายชื่อพนักงานที่อยู่ภายใต้การดูแลของคุณ" : "Employees assigned to your team."}</p>
        </div>
        <label className="manager-team-select">
          <span aria-hidden="true">⌕</span>
          <input aria-label={th ? "ค้นหาพนักงาน" : "Search employees"} placeholder={th ? "ค้นหาพนักงาน..." : "Search employees..."} value={query} onChange={(event) => setQuery(event.target.value)} />
        </label>
      </header>
      <article className="manager-team-card">
        <div className="manager-team-card-title">
          <h2>{th ? "พนักงานในทีม" : "Employees in your team"}</h2>
          <span>{employees.length} {th ? "คน" : "members"}</span>
        </div>
        <div className="manager-team-table-scroll">
          <table className="manager-team-table">
            <thead>
              <tr>
                <th>{th ? "พนักงาน" : "Employee"}</th>
                <th>{th ? "แผนก" : "Department"}</th>
                <th>{th ? "ระดับ" : "Level"}</th>
                <th>{th ? "สถานะการประเมิน" : "Assessment"}</th>
                <th>{th ? "ความคืบหน้าการเรียน" : "Learning Progress"}</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {employees.map((employee) => (
                <tr key={employee.id}>
                  <td><div className="manager-team-identity"><TeamAvatar initial={employee.name[0]} color="blue" /><span><strong>{employee.name}</strong><small>{employee.role}</small></span></div></td>
                  <td>{employee.department}</td>
                  <td>{employee.level}</td>
                  <td>{employee.assessmentStatus.replaceAll("_", " ").toLowerCase()}</td>
                  <td>{employee.learningProgress}%</td>
                  <td><Link href={`/team/members/${employee.id}`}>{th ? "ดูข้อมูล" : "View profile"} ›</Link></td>
                </tr>
              ))}
              {employees.length === 0 && <tr><td colSpan={6}>{th ? "ไม่พบพนักงานในทีม" : "No team members found."}</td></tr>}
            </tbody>
          </table>
        </div>
      </article>
    </div>
  );
}

export function TeamMemberProfile({ employee, extra }: { employee: V1TeamData["members"][number] | null; extra?: ReactNode }) {
  const { language } = useLanguage();
  const th = language === "th";

  if (!employee) {
    return (
      <div className="manager-team-page">
        <article className="manager-team-card">
          <h1>{th ? "ไม่สามารถเข้าถึงข้อมูลนี้ได้" : "Employee profile unavailable"}</h1>
          <p>{th ? "คุณสามารถดูข้อมูลได้เฉพาะพนักงานในทีมที่คุณรับผิดชอบ" : "You can only view profiles for employees assigned to your team."}</p>
          <Link href="/team/members">{th ? "กลับไปหน้าสมาชิกทีม" : "Back to team members"} ›</Link>
        </article>
      </div>
    );
  }

  return (
    <div className="manager-team-page">
      <header className="manager-team-heading">
        <div>
          <h1>{employee.name}</h1>
          <p>{employee.role} · {employee.department} · {employee.level}</p>
        </div>
        <Link className="manager-team-tool" href="/team/members">‹ {th ? "สมาชิกในทีม" : "Team members"}</Link>
      </header>
      <section className="manager-team-metrics four">
        <Metric label={th ? "สถานะ IDP" : "IDP Status"} value={employee.idpStatus} note={employee.idpMilestone || "—"} icon="◎" />
        <Metric label={th ? "ความคืบหน้า IDP" : "IDP Progress"} value={`${employee.idpProgress}%`} note={employee.idpAreas.join(", ") || "—"} color="green" icon="✓" />
        <Metric label={th ? "ความคืบหน้าการเรียน" : "Learning Progress"} value={`${employee.learningProgress}%`} note={employee.nextCourse} color="blue" icon="▤" />
        <Metric label={th ? "หัวหน้า" : "Assigned Manager"} value={employee.manager} note={th ? "ผู้จัดการทีม" : "Team manager"} color="purple" icon="♙" />
      </section>
      <article className="manager-team-card">
        <h2>{th ? "ข้อมูลพนักงาน" : "Employee information"}</h2>
        <p><strong>{th ? "รหัสพนักงาน" : "Employee ID"}:</strong> {employee.code}</p>
        <p><strong>{th ? "อีเมล" : "Email"}:</strong> {employee.email}</p>
        <p><strong>{th ? "สถานะการเรียน" : "Learning Status"}:</strong> {employee.learningStatus}</p>
        <p><strong>{th ? "ผลประเมินล่าสุด" : "Latest final score"}:</strong> {employee.finalScore != null ? `${employee.finalScore.toFixed(2)} / 4` : "—"} · {th ? "Gap" : "Gaps"}: {employee.gaps}</p>
      </article>
      {extra}
    </div>
  );
}
