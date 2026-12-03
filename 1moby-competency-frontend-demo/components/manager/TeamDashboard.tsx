"use client";

import Link from "next/link";
import { useLanguage } from "@/providers/LanguageProvider";
import { getManagerTeamMembers } from "@/lib/teamAccess";

const teamCompletion = [
  { name: "Backend Team", complete: "19 / 22", value: 86, color: "blue" },
  { name: "Frontend Team", complete: "17 / 22", value: 77, color: "blue" },
  { name: "QA Team", complete: "13 / 18", value: 72, color: "blue" },
  { name: "DevOps Team", complete: "13 / 17", value: 65, color: "blue" },
];

const teamLearning = [
  { name: "Backend Team", complete: "112 / 152", value: 74, color: "blue" },
  { name: "Frontend Team", complete: "98 / 140", value: 70, color: "green" },
  { name: "QA Team", complete: "81 / 119", value: 68, color: "purple" },
  { name: "DevOps Team", complete: "78 / 120", value: 65, color: "orange" },
];

const attentionItems = getManagerTeamMembers("M001")
  .filter((employee) => employee.learningStatus === "At Risk" || employee.learningStatus === "Behind")
  .map((employee, index) => ({
    initial: employee.name[0],
    name: employee.name,
    detail: `${employee.team} — ${employee.learningStatus === "Behind" ? "Learning behind" : "Learning at risk"}`,
    action: employee.idpStatus === "Not Started" ? "Start IDP" : "Follow Up",
    color: ["blue", "green", "purple", "orange", "red"][index % 5],
    tone: employee.learningStatus === "Behind" ? "red" : "orange",
    id: employee.id,
  }));

const gaps = [
  { name: "High Gap", count: 8, color: "orange" },
  { name: "Medium Gap", count: 15, color: "yellow" },
  { name: "Low Gap", count: 21, color: "blue" },
  { name: "No Gap", count: 35, color: "green" },
];

const teamScores = [
  { name: "Backend", score: 3, color: "blue" },
  { name: "Frontend", score: 3, color: "blue" },
  { name: "QA", score: 3, color: "blue" },
  { name: "DevOps", score: 2, color: "yellow" },
];

const copy = {
  teamDashboard: { en: "Team Dashboard", th: "แดชบอร์ดทีม" },
  subtitle: { en: "A quick overview of your team's assessment, competency, and learning progress.", th: "ภาพรวมการประเมิน สมรรถนะ และความคืบหน้าการเรียนรู้ของทีม" },
  completed: { en: "completed", th: "เสร็จแล้ว" },
  averageCompetency: { en: "Average competency score", th: "คะแนนสมรรถนะเฉลี่ย" },
  highGap: { en: "High Gap", th: "ช่องว่างสูง" },
  avgCourseProgress: { en: "Avg. course progress", th: "ความคืบหน้าหลักสูตรเฉลี่ย" },
  employees: { en: "Employees", th: "พนักงาน" },
  assessmentCompletion: { en: "Team Assessment Completion", th: "ความคืบหน้าการประเมินทีม" },
  averageScore: { en: "Team Average Score", th: "คะแนนเฉลี่ยของทีม" },
  needsAttention: { en: "Needs Attention", th: "สิ่งที่ต้องติดตาม" },
  viewDetails: { en: "View Details", th: "ดูรายละเอียด" },
  viewAll: { en: "View All", th: "ดูทั้งหมด" },
  gapOverview: { en: "Team Gap Overview", th: "ภาพรวมช่องว่างของทีม" },
  learningProgress: { en: "Team Learning Progress", th: "ความคืบหน้าการเรียนรู้ของทีม" },
  totalAreas: { en: "Total Competency Areas:", th: "จำนวนสมรรถนะทั้งหมด:" },
  upcomingActions: { en: "Upcoming Team Actions", th: "กิจกรรมทีมที่กำลังจะมาถึง" },
  quickInsights: { en: "Quick Insights", th: "ข้อมูลเชิงลึก" },
  pendingEvaluation: { en: "Pending Evaluation", th: "รอการประเมิน" },
  overdueIdp: { en: "Overdue IDP", th: "IDP เกินกำหนด" },
  dueIn: { en: "Due in 2 days", th: "ครบกำหนดใน 2 วัน" },
  employeesSuffix: { en: "Employees", th: "คน" },
  ofTeam: { en: "of team", th: "ของทีม" },
  bestTeam: { en: "Best Performing Team", th: "ทีมที่ทำผลงานดีที่สุด" },
  highestGap: { en: "Highest Gap Area", th: "สมรรถนะที่มีช่องว่างสูงสุด" },
  adaptiveLearning: { en: "Adaptive Learning", th: "การเรียนรู้แบบปรับตัว" },
  backendTeam: { en: "Backend Team", th: "ทีม Backend" },
  averageScoreLabel: { en: "Avg. Score", th: "คะแนนเฉลี่ย" },
  pendingEvaluations: { en: "Pending Evaluations", th: "การประเมินที่รอดำเนินการ" },
  idpReviews: { en: "IDP Reviews", th: "ตรวจสอบ IDP" },
  employeesNeedEvaluation: { en: "5 employees", th: "พนักงาน 5 คน" },
  employeesOverdue: { en: "7 employees", th: "พนักงาน 7 คน" },
  max: { en: "Max:", th: "สูงสุด:" },
};

const metricCopy = [
  { label: { en: "Team Assessment Completion", th: "ความคืบหน้าการประเมินทีม" }, value: "78%", note: "62 of 79 completed", icon: "▣", color: "blue", progress: 78 },
  { label: { en: "Team Average Score", th: "คะแนนเฉลี่ยของทีม" }, value: "3 / 4", note: "Average competency score", icon: "☆", color: "blue" },
  { label: { en: "Team Gap", th: "ช่องว่างสมรรถนะทีม" }, value: "8", note: "High Gap", icon: "△", color: "red" },
  { label: { en: "Team Learning Progress", th: "ความคืบหน้าการเรียนรู้ของทีม" }, value: "72%", note: "Avg. course progress", icon: "▤", color: "green", progress: 72 },
  { label: { en: "Needs Attention", th: "สิ่งที่ต้องติดตาม" }, value: "6", note: "Employees", icon: "⚠", color: "yellow" },
];

function PanelTitle({ title, href, linkLabel }: { title: string; href: string; linkLabel: string }) {
  return (
    <div className="team-panel-title">
      <h2>{title}</h2>
      <Link href={href}>{linkLabel}</Link>
    </div>
  );
}

export function TeamDashboard() {
  const { language } = useLanguage();
  const t = (key: keyof typeof copy) => copy[key][language];
  const localizeTeam = (name: string) => {
    if (language !== "th") return name;
    return name.replace("Backend Team", "ทีม Backend").replace("Frontend Team", "ทีม Frontend").replace("QA Team", "ทีม QA").replace("DevOps Team", "ทีม DevOps");
  };

  return (
    <div className="team-dashboard">
      <header className="team-dashboard-header">
        <div>
          <span className="team-eyebrow">MANAGER WORKSPACE</span>
          <h1>{t("teamDashboard")}</h1>
          <p>{t("subtitle")}</p>
        </div>
        <Link className="team-primary-button" href="/manager/team-assessment">{language === "th" ? "ประเมินทีม" : "Evaluate Team"} <span aria-hidden="true">↗</span></Link>
      </header>

      <section className="team-metrics" aria-label={t("teamDashboard")}>
        {metricCopy.map((metric) => (
          <article className={`team-metric-card ${metric.color}`} key={metric.label.en}>
            <div className="team-metric-heading">
              <h2>{metric.label[language]}</h2>
              <span className="team-metric-icon" aria-hidden="true">{metric.icon}</span>
            </div>
            <strong className="team-metric-value">{metric.value}</strong>
            <p>{metric.note === "Average competency score" ? t("averageCompetency") : metric.note === "Avg. course progress" ? t("avgCourseProgress") : metric.note === "Employees" ? t("employees") : metric.note === "High Gap" ? t("highGap") : metric.note}</p>
            {metric.progress !== undefined && <div className="team-progress-track"><span style={{ width: `${metric.progress}%` }} /></div>}
          </article>
        ))}
      </section>

      <section className="team-primary-grid">
        <article className="team-panel completion-panel">
          <PanelTitle title={t("assessmentCompletion")} href="/manager/team-assessment" linkLabel={t("viewDetails")} />
          <div className="team-progress-list">
            {teamCompletion.map((team) => (
              <div className="team-progress-item" key={team.name}>
                <div className="team-progress-label"><strong>{localizeTeam(team.name)}</strong><span>{team.complete} <b>{team.value}%</b></span></div>
                <div className="team-progress-track"><span className={team.color} style={{ width: `${team.value}%` }} /></div>
              </div>
            ))}
          </div>
        </article>

        <article className="team-panel score-panel">
          <PanelTitle title={t("averageScore")} href="/manager/team-competency" linkLabel={t("viewDetails")} />
          <div className="team-score-chart">
            <div className="team-score-axis" aria-hidden="true"><span>4</span><span>3</span><span>2</span><span>1</span><span>0</span></div>
            <div className="team-score-bars">
              {teamScores.map((team) => <div className="team-score-column" key={team.name}><span className={`team-score-bar ${team.color}`} style={{ height: `${team.score * 25}%` }} /><span>{team.name}</span></div>)}
            </div>
            <span className="team-score-max">{t("max")} 4</span>
          </div>
          <p className="team-score-legend">Backend: <b>3/4</b> Frontend: <b>3/4</b> QA: <b>3/4</b> DevOps: <b className="warning-text">2/4</b></p>
        </article>

        <article className="team-panel attention-panel">
          <PanelTitle title={t("needsAttention")} href="/manager/team-members" linkLabel={t("viewAll")} />
          <div className="team-attention-list">
            {attentionItems.map((person) => (
              <Link className="team-attention-row" href={`/manager/team-members/member-profile?userId=${encodeURIComponent(person.id)}`} key={person.id}>
                <span className={`team-avatar ${person.color}`}>{person.initial}</span>
                <span className="team-person-info"><strong>{person.name}</strong><small>{person.detail}</small></span>
                <span className={`team-status ${person.tone}`}>{person.action}</span>
              </Link>
            ))}
          </div>
        </article>
      </section>

      <section className="team-secondary-grid">
        <article className="team-panel gap-panel">
          <PanelTitle title={t("gapOverview")} href="/manager/team-competency" linkLabel={t("viewDetails")} />
          <div className="team-gap-chart">
            <div className="team-gap-axis" aria-hidden="true"><span>36</span><span>27</span><span>18</span><span>9</span><span>0</span></div>
            <div className="team-gap-columns">
              {gaps.map((gap) => <div className="team-gap-column" key={gap.name} style={{ "--bar-height": `${(gap.count / 36) * 100}%` } as React.CSSProperties}><strong>{gap.count}</strong><span className={`team-gap-bar ${gap.color}`} style={{ height: `${(gap.count / 36) * 100}%` }} /><small>{gap.name}</small></div>)}
            </div>
          </div>
          <div className="team-gap-legend"><span><i className="orange" />High Gap: <b>8</b></span><span><i className="yellow" />Medium Gap: <b>15</b></span><span><i className="blue" />Low Gap: <b>21</b></span><span><i className="green" />No Gap: <b>35</b></span></div>
          <p className="team-total-areas">{t("totalAreas")} <strong>79</strong></p>
        </article>

        <article className="team-panel learning-panel">
          <PanelTitle title={t("learningProgress")} href="/manager/team-learning" linkLabel={t("viewDetails")} />
          <div className="team-progress-list">
            {teamLearning.map((team) => (
              <div className="team-progress-item" key={team.name}>
                <div className="team-progress-label"><strong>{localizeTeam(team.name)}</strong><span>{team.complete} <b>{team.value}%</b></span></div>
                <div className="team-progress-track"><span className={team.color} style={{ width: `${team.value}%` }} /></div>
              </div>
            ))}
          </div>
        </article>
      </section>

      <section className="team-bottom-grid">
        <article className="team-panel actions-panel">
          <PanelTitle title={t("upcomingActions")} href="/manager/team-assessment" linkLabel={t("viewAll")} />
          <Link className="team-action-row" href="/manager/team-assessment"><span className="team-action-date">JUN<br /><b>5</b></span><span><strong>{t("pendingEvaluations")}</strong><small>{t("employeesNeedEvaluation")}</small></span><em>{t("dueIn")}</em></Link>
          <Link className="team-action-row" href="/manager/team-idp"><span className="team-action-date orange-bg">JUN<br /><b>8</b></span><span><strong>{t("idpReviews")}</strong><small>{t("employeesOverdue")}</small></span><em className="orange-pill">{language === "th" ? "ต้องตรวจสอบ" : "Review now"}</em></Link>
        </article>

        <article className="team-panel insights-panel">
          <PanelTitle title={t("quickInsights")} href="/manager/team-competency" linkLabel={t("viewDetails")} />
          <div className="team-insight-row"><span className="insight-spark">✦</span><span><small>{t("bestTeam")}</small><strong>{t("backendTeam")} — {t("averageScoreLabel")} 3 / 4</strong></span></div>
          <div className="team-insight-row"><span className="insight-alert">⌁</span><span><small>{t("highestGap")}</small><strong>{t("adaptiveLearning")} — 8 {t("highGap")}</strong></span></div>
        </article>

        <article className="team-panel team-ring-card">
          <h2>{t("pendingEvaluation")}</h2>
          <div className="team-ring" style={{ "--ring-value": "27%", "--ring-color": "#0872ff" } as React.CSSProperties}><strong>5</strong></div>
          <small>{t("employeesSuffix")}</small><p>6% {t("ofTeam")}</p>
        </article>
        <article className="team-panel team-ring-card">
          <h2>{t("overdueIdp")}</h2>
          <div className="team-ring orange-ring" style={{ "--ring-value": "36%", "--ring-color": "#ff613f" } as React.CSSProperties}><strong>7</strong></div>
          <small>{t("employeesSuffix")}</small><p>9% {t("ofTeam")}</p>
        </article>
      </section>
    </div>
  );
}
