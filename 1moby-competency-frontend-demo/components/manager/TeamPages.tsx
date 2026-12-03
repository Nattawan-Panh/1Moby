"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { getManagerTeamMembers, getManagerVisibleEmployee } from "@/lib/teamAccess";
import { useLanguage } from "@/providers/LanguageProvider";

type TeamRow = {
  name: string;
  initial: string;
  color: string;
  completion: number;
  score: string;
  gap: number;
  learning: number;
};

const teams: TeamRow[] = [
  { name: "Backend Team", initial: "B", color: "blue", completion: 92, score: "3 / 4", gap: 15, learning: 82 },
  { name: "Frontend Team", initial: "F", color: "green", completion: 85, score: "3 / 4", gap: 24, learning: 72 },
  { name: "QA Team", initial: "Q", color: "purple", completion: 70, score: "3 / 4", gap: 32, learning: 61 },
  { name: "DevOps Team", initial: "D", color: "yellow", completion: 62, score: "2 / 4", gap: 39, learning: 54 },
  { name: "Mobile Team", initial: "M", color: "red", completion: 55, score: "2 / 4", gap: 41, learning: 48 },
];

const competencyAreas = [
  { name: "Software Design", values: [85, 80, 72, 78, 65], average: 75, level: "Strong" },
  { name: "Programming", values: [82, 85, 68, 62, 70], average: 71, level: "Strong" },
  { name: "Database Management", values: [75, 65, 72, 60, 55], average: 65, level: "Medium" },
  { name: "System Architecture", values: [68, 70, 55, 65, 48], average: 62, level: "Medium" },
  { name: "Project Management", values: [72, 60, 58, 52, 45], average: 58, level: "Medium" },
  { name: "DevOps & Cloud", values: [65, 45, 48, 82, 38], average: 49, level: "Medium" },
  { name: "System Security", values: [55, 48, 52, 50, 32], average: 43, level: "Medium" },
];

type IdpRow = {
  id: string;
  name: string;
  role: string;
  status: "In Progress" | "Completed" | "Not Started";
  areas: string[];
  gap: number;
  progress: number;
  milestone: string;
  due: string;
  updated: string;
};

const teamEmployees = getManagerTeamMembers("M001");
const managerTeams = [...new Set(teamEmployees.map((employee) => employee.team))];
const idpRows: IdpRow[] = teamEmployees.map((user) => ({
  id: user.id,
  name: user.name,
  role: user.jobTitle,
  status: user.idpStatus ?? "Not Started",
  areas: user.idpAreas ?? [],
  gap: user.idpGap ?? 0,
  progress: user.idpProgress ?? 0,
  milestone: user.idpMilestone ?? "",
  due: user.idpDue ?? "",
  updated: user.idpUpdated ?? "—",
}));

type LearnerRow = {
  id: string;
  name: string;
  role: string;
  team: string;
  progress: number;
  courses: number;
  next: string;
  due: string;
  status: "On Track" | "At Risk" | "Behind" | "Not Started";
};

const learners: LearnerRow[] = teamEmployees.map((user) => ({
  id: user.id,
  name: user.name,
  role: user.jobTitle,
  team: user.team,
  progress: user.learningProgress ?? 0,
  courses: user.learningCourses ?? 0,
  next: user.nextCourse ?? "—",
  due: user.learningDue ?? "—",
  status: user.learningStatus ?? "Not Started",
}));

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
  teams: { en: "Teams", th: "ทีม" },
  members: { en: "Total Members", th: "สมาชิกทั้งหมด" },
  idpCreated: { en: "IDP Created", th: "สร้าง IDP แล้ว" },
  inProgress: { en: "In Progress", th: "กำลังดำเนินการ" },
  notStarted: { en: "Not Started", th: "ยังไม่เริ่ม" },
  activeLearners: { en: "Active Learners", th: "ผู้เรียนที่กำลังเรียน" },
  coursesInProgress: { en: "Courses in Progress", th: "หลักสูตรที่กำลังเรียน" },
  avgCourseProgress: { en: "Avg. Course Progress", th: "ความคืบหน้าหลักสูตรเฉลี่ย" },
  overdueLearning: { en: "Overdue Learning", th: "การเรียนเกินกำหนด" },
  viewAll: { en: "View All", th: "ดูทั้งหมด" },
  viewDetails: { en: "View Details", th: "ดูรายละเอียด" },
  searchTeam: { en: "Search team...", th: "ค้นหาทีม..." },
  searchEmployee: { en: "Search employee...", th: "ค้นหาพนักงาน..." },
  allTeams: { en: "All Teams", th: "ทุกทีม" },
  allStatuses: { en: "All Statuses", th: "ทุกสถานะ" },
  filter: { en: "Filter", th: "ตัวกรอง" },
  export: { en: "Export", th: "ส่งออก" },
  overview: { en: "Team Performance Overview", th: "ภาพรวมผลงานทีม" },
  team: { en: "Team", th: "ทีม" },
  assessmentCompletion: { en: "Assessment Completion", th: "การประเมินเสร็จสิ้น" },
  avgScore: { en: "Avg Score", th: "คะแนนเฉลี่ย" },
  gap: { en: "Team Gap", th: "ช่องว่างทีม" },
  learningColumn: { en: "Learning Progress", th: "ความคืบหน้าการเรียน" },
  competencyOverview: { en: "Competency Profile Overview", th: "ภาพรวมโปรไฟล์สมรรถนะ" },
  competencyArea: { en: "Competency Area", th: "ด้านสมรรถนะ" },
  distribution: { en: "Distribution Across Teams", th: "สัดส่วนแยกตามทีม" },
  level: { en: "Level", th: "ระดับ" },
  heatmap: { en: "Competency Heatmap", th: "แผนภาพสมรรถนะ" },
  scorePerTeam: { en: "Score per team", th: "คะแนนรายทีม" },
  strong: { en: "Strong (≥70%)", th: "แข็งแกร่ง (≥70%)" },
  medium: { en: "Medium (40–69%)", th: "ปานกลาง (40–69%)" },
  low: { en: "Gap (<40%)", th: "ช่องว่าง (<40%)" },
  insights: { en: "Insights & Recommendations", th: "ข้อมูลเชิงลึกและคำแนะนำ" },
  focusSecurity: { en: "Focus on System Security", th: "มุ่งเน้นด้านความปลอดภัยระบบ" },
  securityInsight: { en: "System Security has the lowest avg score of 43%. Recommend targeted training for all teams.", th: "ความปลอดภัยระบบมีคะแนนเฉลี่ยต่ำสุดที่ 43% แนะนำหลักสูตรเฉพาะด้านสำหรับทุกทีม" },
  strength: { en: "Strength to Leverage", th: "จุดแข็งที่ควรต่อยอด" },
  strengthInsight: { en: "Software Design is a strong competency across teams at 75%. Leverage it as a base for cross-training and mentoring.", th: "การออกแบบซอฟต์แวร์เป็นสมรรถนะที่แข็งแกร่งของทีมที่ 75% ใช้เป็นพื้นฐานสำหรับการฝึกข้ามทีมและการให้คำปรึกษา" },
  comparison: { en: "Team Comparison", th: "เปรียบเทียบทีม" },
  comparisonInsight: { en: "Backend Team leads in DevOps & Cloud (65%) and Software Design (85%). Consider sharing best practices across all teams.", th: "ทีม Backend มีคะแนนนำด้าน DevOps & Cloud (65%) และ Software Design (85%) ควรแบ่งปันแนวปฏิบัติที่ดีให้ทุกทีม" },
  avgUpdated: { en: "Average is calculated from all team members who have completed assessments.", th: "ค่าเฉลี่ยคำนวณจากสมาชิกทีมที่ทำแบบประเมินเสร็จแล้ว" },
  idpOverview: { en: "Team IDP Overview", th: "ภาพรวม IDP ของทีม" },
  employee: { en: "Employee", th: "พนักงาน" },
  idpStatus: { en: "IDP Status", th: "สถานะ IDP" },
  focusAreas: { en: "Top Focus Areas", th: "ด้านที่มุ่งเน้น" },
  targetGap: { en: "Target Skill Gap", th: "ช่องว่างทักษะเป้าหมาย" },
  progress: { en: "Progress", th: "ความคืบหน้า" },
  milestone: { en: "Next Milestone", th: "เป้าหมายถัดไป" },
  lastUpdate: { en: "Last Updated", th: "อัปเดตล่าสุด" },
  completed: { en: "Completed", th: "เสร็จสิ้น" },
  allMembers: { en: "All Members", th: "สมาชิกทั้งหมด" },
  active: { en: "Active", th: "กำลังดำเนินการ" },
  atRisk: { en: "At Risk", th: "เสี่ยงล่าช้า" },
  courses: { en: "Courses in Progress", th: "หลักสูตรที่กำลังเรียน" },
  overallProgress: { en: "Overall Progress", th: "ความคืบหน้าโดยรวม" },
  nextLearning: { en: "Next Learning", th: "หลักสูตรถัดไป" },
  status: { en: "Status", th: "สถานะ" },
  onTrack: { en: "On Track", th: "ตามแผน" },
  behind: { en: "Behind", th: "ล่าช้า" },
  completedCourses: { en: "Completed Courses", th: "หลักสูตรที่เรียนจบ" },
  pendingPostTests: { en: "Pending Post-tests", th: "แบบทดสอบหลังเรียนที่รอดำเนินการ" },
  certificatesEarned: { en: "Certificates Earned", th: "ใบรับรองที่ได้รับ" },
  atRiskLearners: { en: "At-Risk Learners", th: "ผู้เรียนที่เสี่ยงล่าช้า" },
  competencyAreas: { en: "Total Competency Areas:", th: "จำนวนด้านสมรรถนะทั้งหมด:" },
};

function useCopy() {
  const { language } = useLanguage();
  return (key: keyof typeof text) => text[key][language];
}

function PageHeading({ title, description, action }: { title: string; description: string; action?: React.ReactNode }) {
  return (
    <header className="manager-team-heading">
      <div className="manager-team-heading-title">
        <Link href="/manager/dashboard" aria-label="Back to manager dashboard">‹</Link>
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

function TeamSelector() {
  return <label className="manager-team-select"><span aria-hidden="true">▣</span><select aria-label="Select team" defaultValue={managerTeams[0]}>{managerTeams.map((team) => <option key={team}>{team}</option>)}</select></label>;
}

function DateSelector() {
  return <button className="manager-team-tool" type="button">▦ <span>May 26 – Jun 1, 2025</span></button>;
}

function ExportButton({ rows }: { rows: Array<Record<string, string | number>> }) {
  const t = useCopy();
  const exportCsv = () => {
    const headers = Object.keys(rows[0] ?? {});
    const csv = [headers.join(","), ...rows.map((row) => headers.map((header) => `"${String(row[header] ?? "").replaceAll('"', '""')}"`).join(","))].join("\r\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "team-report.csv";
    link.click();
    URL.revokeObjectURL(url);
  };
  return <button className="manager-team-tool" type="button" onClick={exportCsv}>⇩ <span>{t("export")}</span></button>;
}

function ProgressBar({ value, color = "blue" }: { value: number; color?: string }) {
  return <div className="manager-team-bar"><span className={color} style={{ width: `${value}%` }} /></div>;
}

function TeamAvatar({ initial, color }: { initial: string; color: string }) {
  return <span className={`manager-team-avatar ${color}`}>{initial}</span>;
}

const attention = [
  { team: "DevOps Team", note: "Assessment completion is below 70%", tag: "Completion: 62%", color: "yellow" },
  { team: "Mobile Team", note: "Average score is below 3 / 4", tag: "Score: 2 / 4", color: "red" },
  { team: "QA Team", note: "Team gap is above 30%", tag: "Gap: 32%", color: "purple" },
];

export function TeamAssessmentPage() {
  const t = useCopy();
  const [query, setQuery] = useState("");
  const [teamFilter, setTeamFilter] = useState("all");
  const visibleTeams = useMemo(() => teams.filter((team) => team.name.toLowerCase().includes(query.toLowerCase()) && (teamFilter === "all" || team.name === teamFilter)), [query, teamFilter]);
  const completionRows = teams.map((team) => ({ name: team.name, value: `${team.completion}%` }));

  return (
    <div className="manager-team-page">
      <PageHeading title={t("assessment")} description={t("assessDescription")} />
      <section className="manager-team-metrics five">
        <Metric label={t("completion")} value="76%" note="60 of 79 completed" icon="▣" />
        <Metric label={t("averageScore")} value="3 / 4" note="Average competency score" color="green" icon="☆" />
        <Metric label={t("gapRatio")} value="22%" note="Competency gap ratio" color="purple" icon="◎" />
        <Metric label={t("learningProgress")} value="68%" note="Average learning progress" color="orange" icon="▤" />
        <Metric label={t("needsAttention")} value="3" note={t("teams")} color="red" icon="⚠" />
      </section>

      <section className="manager-assessment-layout">
        <article className="manager-team-card manager-performance-card">
          <div className="manager-team-card-title"><h2>{t("overview")}</h2><div className="manager-team-controls"><input aria-label={t("searchTeam")} placeholder={t("searchTeam")} value={query} onChange={(event) => setQuery(event.target.value)} /><select aria-label={t("allTeams")} value={teamFilter} onChange={(event) => setTeamFilter(event.target.value)}><option value="all">{t("allTeams")}</option>{teams.map((team) => <option key={team.name}>{team.name}</option>)}</select></div></div>
          <div className="manager-team-table-scroll"><table className="manager-team-table manager-performance-table"><thead><tr><th>{t("team")}</th><th>{t("assessmentCompletion")}</th><th>{t("avgScore")}</th><th>{t("gap")}</th><th>{t("learningColumn")}</th><th /></tr></thead><tbody>
            {visibleTeams.map((team) => <tr key={team.name}><td><div className="manager-team-identity"><TeamAvatar initial={team.initial} color={team.color} /><strong>{team.name}</strong></div></td><td><div className="manager-team-value-bar"><ProgressBar value={team.completion} color={team.completion < 65 ? "red" : team.completion < 75 ? "orange" : "blue"} /><b className={team.completion < 65 ? "red-text" : ""}>{team.completion}%</b></div></td><td><b className={team.score.startsWith("2") ? "orange-text" : "green-text"}>{team.score}</b></td><td><div className="manager-team-value-bar"><ProgressBar value={team.gap * 2} color={team.gap > 35 ? "red" : team.gap > 28 ? "orange" : "green"} /><b className={team.gap > 35 ? "red-text" : "green-text"}>{team.gap}%</b></div></td><td><div className="manager-team-value-bar"><ProgressBar value={team.learning} color="orange" /><b className="orange-text">{team.learning}%</b></div></td><td><Link href="/manager/team-assessment/team-assessment-result" aria-label={`View ${team.name}`}>›</Link></td></tr>)}
          </tbody></table></div>
        </article>
        <article className="manager-team-card manager-attention-card">
          <div className="manager-team-card-title"><h2>{t("needsAttention")}</h2><Link href="/manager/team-members">{t("viewAll")}</Link></div>
          {attention.map((item) => <div className="manager-team-alert" key={item.team}><div className="manager-team-alert-title"><TeamAvatar initial={item.team[0]} color={item.color} /><span><strong>{item.team}</strong><small>{item.note}</small></span><b>›</b></div><div className="manager-team-alert-foot"><ProgressBar value={parseInt(item.tag.match(/\d+/)?.[0] ?? "0", 10)} color="red" /><em className={item.color}>{item.tag}</em></div></div>)}
          <Link className="manager-team-outline-button" href="/manager/team-members">{t("viewAll")} {t("teams")}</Link>
        </article>
      </section>

      <section className="manager-assessment-lower">
        <article className="manager-team-card">
          <div className="manager-team-card-title"><h2>{t("completion")}</h2><Link href="/manager/team-assessment/team-assessment-result">{t("viewDetails")}</Link></div>
          {teams.map((team) => <div className="manager-team-mini-progress" key={team.name}><div><strong>{team.name}</strong><b className={team.completion < 75 ? "orange-text" : "blue-text"}>{team.completion}%</b></div><ProgressBar value={team.completion} color={team.completion < 65 ? "red" : team.completion < 75 ? "orange" : "blue"} /></div>)}
        </article>
        <article className="manager-team-card manager-chart-card">
          <div className="manager-team-card-title"><h2>{t("averageScore")}</h2><Link href="/manager/team-competency">{t("viewDetails")}</Link></div><small className="manager-chart-note">Max: 4</small>
          <div className="manager-simple-chart">{teams.map((team) => <div className="manager-simple-column" key={team.name}><span className={team.color} style={{ height: `${parseInt(team.score, 10) * 25}%` }} /><small>{team.name.replace(" Team", "")}</small></div>)}</div>
        </article>
        <article className="manager-team-card manager-chart-card">
          <div className="manager-team-card-title"><h2>{t("gap")}</h2><Link href="/manager/team-competency">{t("viewDetails")}</Link></div><div className="manager-simple-chart gap-bars">{[8, 15, 21, 35].map((value, index) => <div className="manager-simple-column" key={value}><span className={["orange", "yellow", "blue", "green"][index]} style={{ height: `${(value / 36) * 100}%` }} /><small>{["High Gap", "Medium", "Low Gap", "No Gap"][index]}</small></div>)}</div><p className="manager-chart-note">{t("competencyAreas")} 79</p>
        </article>
        <article className="manager-team-card manager-assessment-status"><h2>Assessment Status</h2><div className="manager-status-grid">{[["60", "Completed Evaluation", "green"], ["5", "Pending Evaluation", "blue"], ["7", "Overdue Assessment", "red"], ["12", "Not Started", "gray"]].map(([value, label, color]) => <div className={color} key={label}><strong>{value}</strong><small>{label}</small></div>)}</div></article>
      </section>

      <section className="manager-assessment-bottom">
        <article className="manager-team-card"><div className="manager-team-card-title"><h2>Upcoming Assessment Actions</h2><Link href="/manager/team-assessment">{t("viewAll")}</Link></div><div className="manager-team-action"><span>Jun 5</span><div><strong>Pending Evaluations</strong><small>5 employees</small></div><em>Due in 2 days</em></div><div className="manager-team-action"><span>Jun 8</span><div><strong>IDP Reviews</strong><small>7 employees</small></div><em>Review now</em></div></article>
        <article className="manager-team-card"><h2>{t("insights")}</h2><div className="manager-team-insight"><b>✦</b><span><small>Best Performing Team</small><strong>Backend Team — Avg. Score 3 / 4</strong></span></div><div className="manager-team-insight"><b>⌁</b><span><small>Highest Gap Area</small><strong>System Security — 43% avg score</strong></span></div></article>
        <article className="manager-team-card"><h2>Evaluation Summary</h2><div className="manager-summary-number">5 <small>Pending Evaluation</small></div><p>7 overdue · 12 not started</p></article>
      </section>
    </div>
  );
}

export function TeamCompetencyPage() {
  const t = useCopy();
  const topScore = Math.round(competencyAreas.reduce((sum, area) => sum + area.average, 0) / competencyAreas.length);
  const heatColor = (value: number) => value >= 70 ? "strong" : value >= 40 ? "medium" : "low";

  return (
    <div className="manager-team-page">
      <PageHeading title={t("competency")} description={t("competencyDescription")} />
      <section className="manager-team-metrics four">
        <Metric label="Top Strength" value="Software Design" note="75% avg score" color="green" icon="☆" />
        <Metric label="Top Gap" value="System Security" note="43% avg score" color="red" icon="⚠" />
        <Metric label="Teams Assessed" value="6 / 6" note="100% of teams" color="blue" icon="♙" />
        <Metric label="Overall Avg Score" value={`${topScore}%`} note="↗ +4% vs last 7 days" color="blue" icon="⌁" />
      </section>
      <section className="manager-competency-layout">
        <article className="manager-team-card manager-competency-table-card">
          <div className="manager-team-card-title"><h2>{t("competencyOverview")}</h2><div className="manager-competency-legend"><span><i className="strong" />{t("strong")}</span><span><i className="medium" />{t("medium")}</span><span><i className="low" />{t("low")}</span></div></div>
          <div className="manager-team-table-scroll"><table className="manager-team-table manager-competency-table"><thead><tr><th>{t("competencyArea")}</th><th>{t("distribution")}</th><th>AVG SCORE</th><th>{t("level")}</th></tr></thead><tbody>
            {competencyAreas.map((area) => <tr key={area.name}><td><strong>{area.name}</strong></td><td><div className="manager-distribution">{[60, 28, 12].map((width, index) => <span className={["strong", "medium", "low"][index]} style={{ width: `${width}%` }} key={index}>{width}%</span>)}</div></td><td><b className={area.average >= 70 ? "green-text" : "orange-text"}>{area.average}%</b></td><td><em className={`manager-level ${area.level.toLowerCase()}`}>{area.level}</em></td></tr>)}
          </tbody></table></div>
          <p className="manager-table-footnote">{t("avgUpdated")}</p>
        </article>
        <article className="manager-team-card manager-heatmap-card">
          <div className="manager-team-card-title"><h2>{t("heatmap")}</h2><small>{t("scorePerTeam")}</small></div>
          <div className="manager-heatmap-scroll"><table className="manager-heatmap"><thead><tr><th /><th>Backend</th><th>Frontend</th><th>QA</th><th>DevOps</th><th>Mobile</th><th>Overall</th></tr></thead><tbody>
            {competencyAreas.map((area) => <tr key={area.name}><th>{area.name}</th>{area.values.map((value, index) => <td key={index}><span className={heatColor(value)}>{value}%</span></td>)}<td><span className={heatColor(area.average)}>{area.average}%</span></td></tr>)}
          </tbody></table></div>
          <div className="manager-competency-legend heat-legend"><span><i className="strong" />{t("strong")}</span><span><i className="medium" />{t("medium")}</span><span><i className="low" />{t("low")}</span></div>
        </article>
      </section>
      <article className="manager-team-card manager-recommendation-card"><h2>♧ {t("insights")}</h2><div className="manager-recommendation-grid"><div><span className="recommend-icon red">⚠</span><h3>{t("focusSecurity")}</h3><p>{t("securityInsight")}</p><b className="red-text">Recommended Targeted Learning</b></div><div><span className="recommend-icon green">☆</span><h3>{t("strength")}</h3><p>{t("strengthInsight")}</p><b className="green-text">Recommended Peer Training</b></div><div><span className="recommend-icon blue">♙</span><h3>{t("comparison")}</h3><p>{t("comparisonInsight")}</p><b className="blue-text">Knowledge Sharing Recommended</b></div></div><p className="manager-team-footnote">Note: Data is updated every 24 hours. Last updated on Jun 1, 2025 08:30 AM.</p></article>
    </div>
  );
}

export function TeamIdpPage() {
  const t = useCopy();
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("all");
  const memberCount = idpRows.length;
  const idpCreatedCount = idpRows.filter((row) => row.status !== "Not Started").length;
  const inProgressCount = idpRows.filter((row) => row.status === "In Progress").length;
  const notStartedCount = idpRows.filter((row) => row.status === "Not Started").length;
  const percentage = (count: number) => memberCount === 0 ? 0 : Math.round((count / memberCount) * 100);
  const visibleRows = useMemo(() => idpRows.filter((row) => row.name.toLowerCase().includes(query.toLowerCase()) && (status === "all" || row.status === status)), [query, status]);
  const exportRows = visibleRows.map(({ name, role, status: rowStatus, areas, gap, progress, milestone, due, updated }) => ({ name, role, status: rowStatus, focusAreas: areas.join("; "), gap, progress, milestone, due, updated }));

  return (
    <div className="manager-team-page">
      <PageHeading title={t("idp")} description={t("idpDescription")} action={<div className="manager-team-heading-tools"><TeamSelector /><DateSelector /><ExportButton rows={exportRows} /></div>} />
      <section className="manager-team-metrics four">
        <Metric label={t("members")} value={String(memberCount)} note={memberCount === 1 ? "1 team member" : `${memberCount} team members`} icon="♙" />
        <Metric label={t("idpCreated")} value={`${idpCreatedCount} (${percentage(idpCreatedCount)}%)`} note={`${idpCreatedCount} of ${memberCount} members`} color="green" icon="✓" />
        <Metric label={t("inProgress")} value={`${inProgressCount} (${percentage(inProgressCount)}%)`} note={`${inProgressCount} of ${memberCount} members`} color="orange" icon="◷" />
        <Metric label={t("notStarted")} value={`${notStartedCount} (${percentage(notStartedCount)}%)`} note={`${notStartedCount} of ${memberCount} members`} color="red" icon="⚠" />
      </section>
      <article className="manager-team-card manager-idp-card">
        <div className="manager-team-card-title"><h2>{t("idpOverview")}</h2><div className="manager-team-controls"><input aria-label={t("searchEmployee")} placeholder={t("searchEmployee")} value={query} onChange={(event) => setQuery(event.target.value)} /><button className="manager-team-tool" type="button">▽ {t("filter")}</button><select aria-label={t("allStatuses")} value={status} onChange={(event) => setStatus(event.target.value)}><option value="all">{t("allStatuses")}</option><option>In Progress</option><option>Completed</option><option>Not Started</option></select><select aria-label="All Priorities"><option>All Priorities</option><option>High</option><option>Medium</option></select></div></div>
        <div className="manager-team-table-scroll"><table className="manager-team-table manager-idp-table"><thead><tr><th>{t("employee")}</th><th>{t("idpStatus")}</th><th>{t("focusAreas")}</th><th>{t("targetGap")}</th><th>{t("progress")}</th><th>{t("milestone")}</th><th>{t("lastUpdate")}</th><th /></tr></thead><tbody>
          {visibleRows.map((row, index) => <tr key={row.id}><td><div className="manager-team-identity"><TeamAvatar initial={row.name[0]} color={["blue", "green", "purple", "orange", "red", "yellow", "blue"][index % 7]} /><span><strong>{row.name}</strong><small>{row.role}</small></span></div></td><td><em className={`manager-idp-status ${row.status.toLowerCase().replace(" ", "-")}`}>{row.status}</em></td><td><div className="manager-skill-pills">{row.areas.map((area, areaIndex) => <span className={areaIndex % 2 ? "green" : "blue"} key={area}>{area}</span>)}</div></td><td><b className={row.gap > 25 ? "red-text" : "orange-text"}>{row.gap}%</b></td><td><div className="manager-idp-progress"><ProgressBar value={row.progress} color={row.progress === 100 ? "green" : row.progress === 0 ? "gray" : "orange"} /><b>{row.progress}%</b></div></td><td><strong>{row.milestone}</strong>{row.due && <small className="manager-due-date">Due: {row.due}</small>}</td><td>{row.updated}</td><td><Link href={`/manager/team-members/member-profile?userId=${encodeURIComponent(row.id)}`} aria-label={`Open profile for ${row.name}`}>›</Link></td></tr>)}
        </tbody></table></div>
        <div className="manager-table-pagination"><span>Showing 1 to {visibleRows.length} of {memberCount} members</span><div><button type="button">‹</button><button className="active" type="button">1</button><button type="button">2</button><button type="button">›</button></div></div>
      </article>
      <p className="manager-team-footnote">Note: Data is updated every 24 hours. Last updated on Jun 1, 2025 08:30 AM.</p>
    </div>
  );
}

export function TeamLearningPage() {
  const t = useCopy();
  const [tab, setTab] = useState("All Members");
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [sort, setSort] = useState("default");
  const [team, setTeam] = useState("all");
  const teamRows = useMemo(() => learners.filter((row) => team === "all" || row.team === team), [team]);
  const activeCount = teamRows.filter((row) => row.status !== "Not Started").length;
  const atRiskCount = teamRows.filter((row) => row.status === "At Risk" || row.status === "Behind").length;
  const completedCount = teamRows.filter((row) => row.progress === 100).length;
  const courseCount = teamRows.reduce((sum, row) => sum + row.courses, 0);
  const averageProgress = teamRows.length === 0 ? 0 : Math.round(teamRows.reduce((sum, row) => sum + row.progress, 0) / teamRows.length);
  const visibleRows = useMemo(() => teamRows.filter((row) => (tab === "All Members" || (tab === "Active" && row.status !== "Not Started") || (tab === "At Risk" && (row.status === "At Risk" || row.status === "Behind")) || (tab === "Completed" && row.progress === 100)) && row.name.toLowerCase().includes(query.toLowerCase()) && (statusFilter === "all" || row.status === statusFilter)).sort((a, b) => sort === "high-low" ? b.progress - a.progress : sort === "low-high" ? a.progress - b.progress : 0), [teamRows, tab, query, statusFilter, sort]);

  return (
    <div className="manager-team-page">
      <PageHeading title={t("learning")} description={t("learningDescription")} action={<div className="manager-team-heading-tools"><label className="manager-team-select"><span aria-hidden="true">▣</span><select value={team} onChange={(event) => setTeam(event.target.value)} aria-label={t("allTeams")}><option value="all">{t("allTeams")}</option>{managerTeams.map((item) => <option key={item}>{item}</option>)}</select></label><DateSelector /><ExportButton rows={visibleRows.map((row) => ({ name: row.name, progress: row.progress, courses: row.courses, status: row.status }))} /></div>} />
      <section className="manager-team-metrics four">
        <Metric label={t("activeLearners")} value={`${activeCount} / ${teamRows.length}`} note={`${teamRows.length === 0 ? 0 : Math.round((activeCount / teamRows.length) * 100)}% of team`} icon="♙" />
        <Metric label={t("coursesInProgress")} value={String(courseCount)} note={t("coursesInProgress")} color="green" icon="▤" />
        <Metric label={t("avgCourseProgress")} value={`${averageProgress}%`} note={t("avgCourseProgress")} color="purple" icon="♧" />
        <Metric label={t("overdueLearning")} value={String(atRiskCount)} note={t("needsAttention")} color="orange" icon="⚠" />
      </section>
      <article className="manager-team-card manager-learning-card">
        <div className="manager-learning-toolbar"><div className="manager-learning-tabs">{[["All Members", teamRows.length], ["Active", activeCount], ["At Risk", atRiskCount], ["Completed", completedCount]].map(([label, count]) => <button className={tab === label ? "active" : ""} key={label} onClick={() => setTab(String(label))} type="button">{label === "All Members" ? t("allMembers") : label === "Active" ? t("active") : label === "At Risk" ? t("atRisk") : t("completed")} <b>{count}</b></button>)}</div><div className="manager-team-controls"><input aria-label={t("searchEmployee")} placeholder={t("searchEmployee")} value={query} onChange={(event) => setQuery(event.target.value)} /><select aria-label={t("allStatuses")} value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)}><option value="all">{t("allStatuses")}</option><option>On Track</option><option>At Risk</option><option>Behind</option><option>Not Started</option></select><select aria-label="Progress order" value={sort} onChange={(event) => setSort(event.target.value)}><option value="default">Progress (High - Low)</option><option value="high-low">Progress (High - Low)</option><option value="low-high">Progress (Low - High)</option></select></div></div>
        <div className="manager-team-table-scroll"><table className="manager-team-table manager-learning-table"><thead><tr><th>{t("employee")}</th><th>{t("overallProgress")}</th><th>{t("courses")}</th><th>{t("nextLearning")}</th><th>{t("status")}</th><th /></tr></thead><tbody>
          {visibleRows.map((row, index) => <tr key={row.id}><td><div className="manager-team-identity"><TeamAvatar initial={row.name[0]} color={["purple", "green", "blue", "orange", "red", "gray"][index % 6]} /><span><strong>{row.name}</strong><small>{row.role}</small></span></div></td><td><div className={`manager-learning-progress ${row.progress >= 80 ? "green-text" : row.progress === 0 ? "gray-text" : row.progress < 30 ? "red-text" : "orange-text"}`}><b>{row.progress}%</b><ProgressBar value={row.progress} color={row.progress >= 80 ? "green" : row.progress < 30 ? "red" : "orange"} /></div></td><td><span className="manager-course-count">▤ {row.courses || "—"} {row.courses === 1 ? "course" : "courses"}</span></td><td><div className="manager-next-course"><strong>{row.next}</strong><small>Due: {row.due}</small></div></td><td><em className={`manager-learning-status ${row.status.toLowerCase().replace(" ", "-")}`}>{row.status}</em></td><td><Link href={`/manager/team-members/member-profile?userId=${encodeURIComponent(row.id)}`} aria-label={`Open profile for ${row.name}`}>›</Link></td></tr>)}
        </tbody></table></div>
        <div className="manager-table-pagination"><span>Showing 1 – {visibleRows.length} of {teamRows.length} members</span><div><button type="button">‹</button><button className="active" type="button">1</button><button type="button">2</button><button type="button">›</button></div></div>
      </article>
      <section className="manager-learning-summary">{[[t("atRiskLearners"), "3", "employees", "orange"], [t("completedCourses"), "24", "courses", "blue"], [t("pendingPostTests"), "5", "learners", "purple"], [t("certificatesEarned"), "8", "certificates", "green"]].map(([label, value, unit, color]) => <article className={color} key={label}><span>{label}</span><b>{value}</b><small>{unit}</small></article>)}</section>
      <p className="manager-team-footnote">Note: Data is updated every 24 hours. Last updated on Jun 1, 2025 08:30 AM.</p>
    </div>
  );
}

export function TeamMembersPage() {
  const { language } = useLanguage();
  const [query, setQuery] = useState("");
  const employees = useMemo(
    () => getManagerTeamMembers("M001").filter((employee) =>
      `${employee.name} ${employee.jobTitle} ${employee.team}`.toLowerCase().includes(query.toLowerCase()),
    ),
    [query],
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
          <input
            aria-label={th ? "ค้นหาพนักงาน" : "Search employees"}
            placeholder={th ? "ค้นหาพนักงาน..." : "Search employees..."}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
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
                <th>{th ? "ทีม" : "Team"}</th>
                <th>{th ? "ความคืบหน้าการเรียน" : "Learning Progress"}</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {employees.map((employee) => (
                <tr key={employee.id}>
                  <td><div className="manager-team-identity"><TeamAvatar initial={employee.name[0]} color="blue" /><span><strong>{employee.name}</strong><small>{employee.jobTitle}</small></span></div></td>
                  <td>{employee.department}</td>
                  <td>{employee.team}</td>
                  <td>{employee.learningProgress ?? 0}%</td>
                  <td><Link href={`/manager/team-members/member-profile?userId=${encodeURIComponent(employee.id)}`}>{th ? "ดูข้อมูล" : "View profile"} ›</Link></td>
                </tr>
              ))}
              {employees.length === 0 && (
                <tr><td colSpan={5}>{th ? "ไม่พบพนักงานในทีม" : "No team members found."}</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </article>
    </div>
  );
}

export function TeamMemberProfile() {
  const { language } = useLanguage();
  const searchParams = useSearchParams();
  const employeeId = searchParams.get("userId") ?? "";
  const employee = getManagerVisibleEmployee("M001", employeeId);
  const th = language === "th";

  if (!employee) {
    return (
      <div className="manager-team-page">
        <article className="manager-team-card">
          <h1>{th ? "ไม่สามารถเข้าถึงข้อมูลนี้ได้" : "Employee profile unavailable"}</h1>
          <p>{th ? "คุณสามารถดูข้อมูลได้เฉพาะพนักงานในทีมที่คุณรับผิดชอบ" : "You can only view profiles for employees assigned to your team."}</p>
          <Link href="/manager/team-members">{th ? "กลับไปหน้าสมาชิกทีม" : "Back to team members"} ›</Link>
        </article>
      </div>
    );
  }

  return (
    <div className="manager-team-page">
      <header className="manager-team-heading">
        <div>
          <h1>{employee.name}</h1>
          <p>{employee.jobTitle} · {employee.department} · {employee.team}</p>
        </div>
        <Link className="manager-team-tool" href="/manager/team-members">‹ {th ? "สมาชิกในทีม" : "Team members"}</Link>
      </header>
      <section className="manager-team-metrics four">
        <Metric label={th ? "สถานะ IDP" : "IDP Status"} value={employee.idpStatus ?? "Not Started"} note={employee.idpMilestone ?? ""} icon="◎" />
        <Metric label={th ? "ความคืบหน้า IDP" : "IDP Progress"} value={`${employee.idpProgress ?? 0}%`} note={(employee.idpAreas ?? []).join(", ")} color="green" icon="✓" />
        <Metric label={th ? "ความคืบหน้าการเรียน" : "Learning Progress"} value={`${employee.learningProgress ?? 0}%`} note={employee.nextCourse ?? "—"} color="blue" icon="▤" />
        <Metric label={th ? "ทีมที่รับผิดชอบ" : "Assigned Manager"} value="Somchai K." note={th ? "ผู้จัดการทีม" : "Team manager"} color="purple" icon="♙" />
      </section>
      <article className="manager-team-card">
        <h2>{th ? "ข้อมูลพนักงาน" : "Employee information"}</h2>
        <p><strong>{th ? "รหัสพนักงาน" : "Employee ID"}:</strong> {employee.id}</p>
        <p><strong>{th ? "อีเมล" : "Email"}:</strong> {employee.id.toLowerCase()}@1moby.com</p>
        <p><strong>{th ? "สถานะการเรียน" : "Learning Status"}:</strong> {employee.learningStatus ?? "Not Started"}</p>
      </article>
    </div>
  );
}
