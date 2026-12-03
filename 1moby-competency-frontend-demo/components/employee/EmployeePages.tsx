"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { getDemoUserForRole } from "@/lib/teamAccess";
import { useLanguage } from "@/providers/LanguageProvider";

type RadarChartProps = {
  labels: string[];
  values: number[];
  expected?: number[];
};

function RadarChart({ labels, values, expected }: RadarChartProps) {
  const centerX = 130;
  const centerY = 108;
  const radius = 72;
  const point = (value: number, index: number) => {
    const angle = (Math.PI * 2 * index) / labels.length - Math.PI / 2;
    const distance = (Math.max(0, Math.min(value, 4)) / 4) * radius;
    return `${(centerX + Math.cos(angle) * distance).toFixed(2)},${(centerY + Math.sin(angle) * distance).toFixed(2)}`;
  };
  const rings = [1, 2, 3, 4].map((level) =>
    labels.map((_, index) => point(level, index)).join(" "),
  );
  const scorePoints = labels.map((_, index) => point(values[index] ?? 0, index)).join(" ");
  const expectedPoints = expected?.map((_, index) => point(expected[index], index)).join(" ");

  return (
    <svg className="employee-radar" viewBox="0 0 260 220" role="img" aria-label="Competency radar chart">
      {rings.map((points, index) => (
        <polygon key={index} points={points} className="radar-grid" />
      ))}
      {labels.map((label, index) => (
        <line
          key={label}
          x1={centerX}
          y1={centerY}
          x2={point(4, index).split(",")[0]}
          y2={point(4, index).split(",")[1]}
          className="radar-axis"
        />
      ))}
      {expectedPoints && <polygon points={expectedPoints} className="radar-expected" />}
      <polygon points={scorePoints} className="radar-score" />
      {labels.map((label, index) => {
        const angle = (Math.PI * 2 * index) / labels.length - Math.PI / 2;
        const x = (centerX + Math.cos(angle) * 100).toFixed(2);
        const y = (centerY + Math.sin(angle) * 100).toFixed(2);
        return (
          <text key={label} x={x} y={y} className="radar-label" textAnchor="middle">
            {label}
          </text>
        );
      })}
    </svg>
  );
}

function ProgressRing({ value, color = "blue" }: { value: number; color?: string }) {
  return (
    <div className={`employee-ring ${color}`} style={{ "--progress": `${value}%` } as React.CSSProperties}>
      <span>{value}%</span>
    </div>
  );
}

function PageHeading({ title, subtitle, action }: { title: string; subtitle: string; action?: React.ReactNode }) {
  return (
    <header className="employee-page-heading">
      <div>
        <h1>{title}</h1>
        <p>{subtitle}</p>
      </div>
      {action}
    </header>
  );
}

const competencyLabels = [
  "Ownership",
  "Adaptive",
  "Collaboration",
  "Programming",
  "Software Design",
  "Data",
  "Code Control",
  "Analytical",
  "People",
  "Result",
  "Impact",
];

export function EmployeeDashboard() {
  const { language } = useLanguage();
  const th = language === "th";
  const labels = th
    ? ["รับผิดชอบ", "ปรับตัว", "ร่วมมือ", "เขียนโปรแกรม", "ออกแบบระบบ", "ข้อมูล", "ควบคุมโค้ด", "วิเคราะห์", "บุคลากร", "ผลลัพธ์", "สร้างผลกระทบ"]
    : competencyLabels;
  const tasks = [
    { title: th ? "ทำแบบประเมินตนเองให้เสร็จ" : "Complete Self Assessment", label: th ? "ใกล้ครบกำหนด" : "Due soon", tone: "orange", href: "/employee/my-assessment" },
    { title: th ? "เรียนต่อ: Leadership Essentials" : "Continue Course: Leadership Essentials", label: th ? "กำลังเรียน" : "In progress", tone: "blue", href: "/employee/my-learning" },
    { title: th ? "อัปเดตหลักฐาน IDP" : "Update IDP Evidence", label: th ? "รอดำเนินการ" : "Pending", tone: "gray", href: "/employee/my-idp" },
    { title: th ? "ทำภารกิจประจำวัน" : "Complete Daily Mission", label: th ? "วันนี้" : "Today", tone: "green", href: "/employee/missions" },
    { title: th ? "แลกรางวัลที่ต้องการ" : "Redeem reward request", label: th ? "รอดำเนินการ" : "Pending", tone: "gray", href: "/employee/rewards" },
  ];

  return (
    <div className="employee-design employee-dashboard">
      <PageHeading
        title="Dashboard"
        subtitle={th ? "ยินดีต้อนรับ, One.Moby — ภาพรวมการประเมิน การเรียนรู้ และแผนพัฒนาของคุณ" : "Welcome back, One.Moby — your assessment, learning, and development at a glance."}
      />

      <section className="dashboard-layout">
        <div className="dashboard-main">
          <div className="dashboard-kpis">
            <article className="employee-card dashboard-kpi">
              <span className="kpi-icon coral">▣</span>
              <div><small>{th ? "สถานะการประเมิน" : "Assessment Status"}</small><strong>{th ? "กำลังดำเนินการ" : "In Progress"}</strong><p>{th ? "แบบประเมินตนเองครบกำหนดใน 5 วัน" : "Self-assessment due in 5 days"}</p><div className="mini-progress"><span style={{ width: "65%" }} /></div><small>65%</small></div>
            </article>
            <article className="employee-card dashboard-kpi">
              <span className="kpi-icon blue">↗</span>
              <div><small>{th ? "คะแนนสมรรถนะ" : "Competency Score"}</small><strong>3.00 / 4.00</strong><p>{th ? "คะแนนเฉลี่ยปัจจุบัน" : "Current average score"}</p></div>
            </article>
            <article className="employee-card dashboard-kpi">
              <span className="kpi-icon purple">◫</span>
              <div><small>{th ? "ความคืบหน้า IDP" : "IDP Progress"}</small><strong>58%</strong><p>{th ? "ทำกิจกรรมแล้ว 4 จาก 7 รายการ" : "4 of 7 activities completed"}</p><div className="mini-progress"><span style={{ width: "58%" }} /></div></div>
            </article>
            <article className="employee-card dashboard-kpi">
              <span className="kpi-icon amber">▤</span>
              <div><small>{th ? "ความคืบหน้าการเรียน" : "Learning Progress"}</small><strong>72%</strong><p>{th ? "มี 3 หลักสูตรที่กำลังเรียน" : "3 assigned courses active"}</p><div className="mini-progress amber-progress"><span style={{ width: "72%" }} /></div></div>
            </article>
          </div>

          <div className="dashboard-middle">
            <article className="employee-card competency-overview-card">
              <h2>{th ? "ภาพรวมสมรรถนะ" : "Competency Overview"}</h2>
              <RadarChart labels={labels} values={[3.4, 3.6, 3.1, 2.8, 2.7, 3.2, 3, 2.8, 3.3, 3.5, 3.1]} expected={[3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3]} />
              <div className="chart-legend"><span><i className="legend-blue" />{th ? "ระดับปัจจุบัน" : "Current Level"}</span><span><i className="legend-gray" />{th ? "ระดับที่คาดหวัง" : "Expected Level"}</span></div>
              <Link className="employee-button soft-button full-button" href="/employee/my-competency-profile">{th ? "ดูโปรไฟล์และช่องว่าง →" : "View My Profile & Gap →"}</Link>
            </article>

            <article className="employee-card tasks-card">
              <h2>{th ? "งานที่ต้องทำ" : "My Tasks"}</h2>
              <div className="task-list">
                {tasks.map((task) => (
                  <Link className="dashboard-task" href={task.href} key={task.title}>
                    <span className="task-dot" />
                    <strong>{task.title}</strong>
                    <span className={`task-status ${task.tone}`}>{task.label}</span>
                  </Link>
                ))}
              </div>
            </article>
          </div>

          <article className="employee-card learning-progress-card">
            <div className="card-title-row">
              <h2>{th ? "ความคืบหน้าการเรียนและ IDP" : "Learning & IDP Progress"}</h2>
              <Link className="employee-button primary-button" href="/employee/my-learning">{th ? "ไปที่การเรียน →" : "Go to Learning →"}</Link>
            </div>
            <div className="learning-progress-columns">
              <div>
                <small className="employee-eyebrow">{th ? "หลักสูตรที่กำลังเรียน" : "Active Courses"}</small>
                <p className="course-progress-label"><span>Competency Foundation</span><b>80%</b></p><div className="mini-progress"><span style={{ width: "80%" }} /></div>
                <p className="course-progress-label"><span>Communication for Collaboration</span><b>55%</b></p><div className="mini-progress"><span style={{ width: "55%" }} /></div>
              </div>
              <div className="idp-progress-side">
                <small className="employee-eyebrow">{th ? "กิจกรรม IDP" : "IDP Activities"}</small>
                <div className="ring-list">
                  <div><ProgressRing value={75} /><span>{th ? "หลักสูตรออนไลน์" : "Online Course"}</span></div>
                  <div><ProgressRing value={50} color="navy" /><span>{th ? "การโค้ช" : "Coaching"}</span></div>
                  <div><ProgressRing value={30} color="coral" /><span>OJT</span></div>
                  <div><ProgressRing value={60} color="amber" /><span>{th ? "เรียนรู้ด้วยตนเอง" : "Self Learning"}</span></div>
                </div>
              </div>
            </div>
          </article>

          <article className="employee-card recent-activity-card">
            <h2>{th ? "กิจกรรมล่าสุด" : "Recent Activity"}</h2>
            <div className="employee-table-wrap">
              <table className="employee-table">
                <thead><tr><th>{th ? "กิจกรรม" : "Activity"}</th><th>{th ? "โมดูล" : "Module"}</th><th>{th ? "วันที่" : "Date"}</th><th>{th ? "สถานะ" : "Status"}</th></tr></thead>
                <tbody>
                  <tr><td>{th ? "ส่งแบบทดสอบบทเรียน" : "Submitted lesson quiz"}</td><td><span className="table-tag blue-tag">Learning</span></td><td>{th ? "วันนี้" : "Today"}</td><td><span className="table-tag green-tag">{th ? "สำเร็จ" : "Completed"}</span></td></tr>
                  <tr><td>{th ? "อัปเดตความคืบหน้า IDP" : "Updated IDP progress"}</td><td><span className="table-tag blue-tag">IDP</span></td><td>{th ? "เมื่อวาน" : "Yesterday"}</td><td><span className="table-tag amber-tag">{th ? "รอตรวจสอบ" : "Pending Review"}</span></td></tr>
                  <tr><td>{th ? 'ได้รับเหรียญ "Fast Learner"' : 'Earned badge "Fast Learner"'}</td><td><span className="table-tag amber-tag">Badge</span></td><td>{th ? "2 วันที่แล้ว" : "2 days ago"}</td><td><span className="table-tag green-tag">{th ? "สำเร็จ" : "Completed"}</span></td></tr>
                </tbody>
              </table>
            </div>
          </article>
        </div>

        <aside className="dashboard-aside">
          <article className="points-card">
            <div className="points-heading"><h2>☆ {th ? "สรุปคะแนน" : "Points Summary"}</h2><Link href="/employee/points-badges">{th ? "ดูทั้งหมด" : "View All"}</Link></div>
            <small>{th ? "คะแนนทั้งหมด" : "Total Points"}</small><strong className="points-value">1,250 <small>pts</small></strong>
            <div className="expiring-points"><span>{th ? "คะแนนใกล้หมดอายุ" : "Expiring Soon"}</span><b>150 pts</b><div className="mini-progress"><span style={{ width: "88%" }} /></div></div>
            <Link href="/employee/points-badges" className="points-button">{th ? "ดูคะแนน" : "View Points"}</Link>
          </article>
          <article className="employee-card daily-missions-card">
            <div className="card-title-row"><h2>◎ {th ? "ภารกิจประจำวัน" : "Daily Missions"}</h2><small>1/3</small></div>
            <ul className="daily-checklist"><li className="checked">✓ <span>{th ? "เรียนจบหนึ่งบทเรียน" : "Complete 1 lesson"}</span></li><li>○ <span>{th ? "สอบผ่านหนึ่งแบบทดสอบ" : "Pass 1 quiz"}</span></li><li>○ <span>{th ? "อัปเดตความคืบหน้า IDP" : "Update IDP progress"}</span></li></ul>
            <div className="mini-progress"><span style={{ width: "34%" }} /></div>
          </article>
          <article className="rewards-card">
            <h2>♔ {th ? "รางวัล" : "Rewards"}</h2>
            <div className="reward-feature"><div>♔ {th ? "ของรางวัลพิเศษ" : "Special Reward"}</div><strong>1,250 {th ? "คะแนนพร้อมใช้" : "pts available"}</strong><span>{th ? "แลกรางวัลด้วยคะแนนสะสม" : "Redeem rewards with your points"}</span></div>
            <Link href="/employee/rewards" className="reward-button">{th ? "ดูรางวัล →" : "Browse Rewards →"}</Link>
          </article>
        </aside>
      </section>
    </div>
  );
}

const assessmentCards = [
  { group: "Core Assessment", subtitle: "Organization core competencies", title: "Core Assessment", description: "Assess 4 core competencies", tags: ["Create Impact", "Take Ownership", "Adaptive", "Collaboration"], icon: "◎", color: "blue" },
  { group: "Managerial Assessment", subtitle: "Management competencies", title: "People Assessment", description: "Assess 4 managerial competencies", tags: ["Process", "Purpose", "People", "Result"], icon: "♙", color: "purple" },
  { group: "Functional Assessment", subtitle: "Role-specific competencies", title: "Functional For SE Assessment", description: "Assess role-specific competencies for Software Engineer", tags: ["5 competencies"], icon: "‹›", color: "orange" },
];

export function EmployeeAssessment() {
  const { language } = useLanguage();
  const basePath = usePathname().startsWith("/manager") ? "/manager" : "/employee";
  const th = language === "th";
  const [tab, setTab] = useState<"pending" | "completed">("pending");

  return (
    <div className="employee-design employee-assessment">
      <PageHeading title={th ? "การประเมินของฉัน" : "My Assessment"} subtitle={th ? "ติดตามและทำแบบประเมินสมรรถนะตามรอบการประเมินของคุณ" : "Track and complete competency assessments for your current cycle."} />
      <div className="employee-tabs" role="tablist" aria-label={th ? "สถานะการประเมิน" : "Assessment status"}>
        <button role="tab" aria-selected={tab === "pending"} className={tab === "pending" ? "active" : ""} onClick={() => setTab("pending")}>{th ? "รอประเมิน" : "Pending Assessment"} <b>3</b></button>
        <button role="tab" aria-selected={tab === "completed"} className={tab === "completed" ? "active" : ""} onClick={() => setTab("completed")}>{th ? "ประเมินเสร็จแล้ว" : "Completed Assessment"} <b>2</b></button>
      </div>
      {tab === "pending" ? (
        <>
          <section className="assessment-cycle">
            <div className="cycle-icon">▣</div><div className="cycle-copy"><small>{th ? "รอบการประเมินปัจจุบัน" : "Current Cycle"}</small><h2>{th ? "การประเมินประจำปี 2026" : "Annual Assessment 2026"}</h2><p>{th ? "ช่วงประเมิน: 1 เม.ย. 2026 - 31 พ.ค. 2026" : "Assessment Period: 1 Apr 2026 - 31 May 2026"}</p></div>
            <div className="cycle-days"><small>{th ? "เวลาที่เหลือ" : "Time Remaining"}</small><strong>26</strong><span>{th ? "วัน" : "days"}</span></div>
          </section>
          {assessmentCards.map((card) => (
            <section className="assessment-category" key={card.group}>
              <div className="assessment-category-heading"><h2>{th && card.group === "Core Assessment" ? "การประเมินสมรรถนะหลัก" : th && card.group === "Managerial Assessment" ? "การประเมินด้านการบริหาร" : th ? "การประเมินตามสายงาน" : card.group}</h2><p>{th ? "สมรรถนะตามเกณฑ์องค์กรและบทบาทงาน" : card.subtitle}</p></div>
              <article className="employee-card assessment-item">
                <span className={`assessment-icon ${card.color}`}>{card.icon}</span>
                <div className="assessment-copy"><h3>{card.title}</h3><p>{card.description}</p><div className="assessment-tags">{card.tags.map((tag) => <span key={tag}>{tag}</span>)}</div></div>
                <div className="assessment-deadline"><span>{th ? "กำหนดส่ง" : "Due Date"}</span><strong>5 May 2026</strong><span className="pending-pill">{th ? "รอดำเนินการ" : "Pending"}</span><Link href={`${basePath}/my-assessment/assessment-form`} className="employee-button primary-button">{th ? "เริ่มทำ" : "Get Started"}</Link></div>
              </article>
            </section>
          ))}
        </>
      ) : (
        <div className="completed-assessments">
          {[
            { title: "Annual Assessment 2025", date: "31 May 2025", score: "3.4 / 4.0" },
            { title: "Mid-year Assessment 2025", date: "30 Jun 2025", score: "3.2 / 4.0" },
          ].map((assessment) => <article className="employee-card completed-assessment" key={assessment.title}><span className="assessment-icon blue">✓</span><div><h3>{assessment.title}</h3><p>{th ? "เสร็จสิ้นเมื่อ" : "Completed"} {assessment.date}</p></div><strong>{assessment.score}</strong><span className="table-tag green-tag">{th ? "เสร็จสิ้น" : "Completed"}</span></article>)}
        </div>
      )}
    </div>
  );
}

const competencyRows = [
  ["Create Impact", "Core", 3, 3], ["Take Ownership", "Core", 3, 3], ["Adaptive", "Core", 2, 3], ["Collaboration", "Core", 2, 3],
  ["People", "Mgr", 2, 3], ["Result", "Mgr", 3, 4], ["Programming & Code Quality", "Func", 2, 3], ["Software & Architecture Design", "Func", 3, 3],
  ["Databases & Data Management", "Func", 4, 3], ["Code Version Control", "Func", 4, 3], ["Analytical Thinking & Time Management", "Func", 2, 3],
];

export function EmployeeCompetencyProfile() {
  const { language } = useLanguage();
  const pathname = usePathname();
  const isManager = pathname.startsWith("/manager");
  const basePath = isManager ? "/manager" : "/employee";
  const currentUser = getDemoUserForRole(isManager ? "manager" : "employee");
  const th = language === "th";
  const developmentAreas = [
    { name: th ? "บุคลากร" : "People", score: "2 / 3", gap: -1, icon: "♙" },
    { name: th ? "การปรับตัว" : "Adaptive", score: "2 / 3", gap: -1, icon: "◎" },
    { name: th ? "ผลลัพธ์" : "Result", score: "3 / 4", gap: -1, icon: "☆" },
  ];
  return (
    <div className="employee-design employee-competency">
      <PageHeading title={th ? "โปรไฟล์สมรรถนะของฉัน" : "My Competency Profile"} subtitle={th ? "สรุปผลสมรรถนะ จุดแข็ง ช่องว่าง และคำแนะนำในการพัฒนา" : "A summary of your competency results, strengths, gaps, and recommended development actions."} />
      <section className="profile-kpis">
        <article className="employee-card profile-kpi"><span className="kpi-icon blue">↗</span><div><small>{th ? "คะแนนสมรรถนะ" : "Competency Score"}</small><strong>{(currentUser?.competencyScore ?? 3).toFixed(1)}</strong><p>{th ? "คะแนนเฉลี่ย" : "Average Score"}</p></div></article>
        <article className="employee-card profile-kpi"><span className="kpi-icon teal">◎</span><div><small>{th ? "สมรรถนะทั้งหมด" : "All Competencies"}</small><strong>11</strong><p>{th ? "หลัก, การจัดการ และเทคนิค" : "Core, Mgt & Technical"}</p></div></article>
        <article className="employee-card profile-kpi"><span className="kpi-icon amber">!</span><div><small>{th ? "ด้านที่ต้องพัฒนา" : "Development Areas"}</small><strong>3</strong><p>{th ? "ต้องให้ความสำคัญ" : "Require Focus"}</p></div></article>
        <article className="employee-card profile-kpi"><span className="kpi-icon purple">◫</span><div><small>{th ? "IDP ที่กำลังทำ" : "Active IDP"}</small><strong>2</strong><p>{th ? "กำลังดำเนินการ" : "In Progress"}</p></div></article>
      </section>

      <section className="competency-analysis">
        <article className="employee-card profile-chart-card"><h2>{th ? "ภาพรวมสมรรถนะ" : "Competency Overview"}</h2><RadarChart labels={th ? ["ปรับตัว", "ร่วมมือ", "โปรแกรม", "ออกแบบ", "ข้อมูล", "ควบคุม", "วิเคราะห์", "บุคลากร", "ผลลัพธ์", "สร้างผล", "รับผิดชอบ"] : competencyLabels} values={[3.4, 3.3, 2.8, 3, 3.7, 3.8, 2.4, 2.5, 3, 3.2, 3.4]} expected={[3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3]} /><div className="chart-legend"><span><i className="legend-blue" />{th ? "คะแนน" : "Score"}</span><span><i className="legend-orange" />{th ? "คะแนนที่คาดหวัง" : "Expected"}</span></div></article>
        <article className="employee-card gap-analysis-card"><h2>{th ? "วิเคราะห์ช่องว่าง" : "Gap Analysis"}</h2><div className="employee-table-wrap"><table className="employee-table gap-table"><thead><tr><th>{th ? "สมรรถนะ" : "Competency"}</th><th>{th ? "ประเภท" : "Type"}</th><th>{th ? "คะแนน" : "Score"}</th><th>{th ? "เป้าหมาย" : "Expected"}</th><th>Gap</th><th>{th ? "สถานะ" : "Status"}</th></tr></thead><tbody>{competencyRows.map(([name, type, score, expected]) => { const gap = Number(score) - Number(expected); return <tr key={name}><td><Link href={`${basePath}/my-competency-profile/competency-detail`}>{th && name === "Create Impact" ? "สร้างผลกระทบ" : th && name === "Take Ownership" ? "รับผิดชอบ" : name}</Link></td><td><span className={`type-pill ${type === "Core" ? "core" : type === "Mgr" ? "manager" : "functional"}`}>{type}</span></td><td>{score}</td><td>{expected}</td><td className={gap < 0 ? "negative-gap" : gap > 0 ? "positive-gap" : ""}>{gap > 0 ? `+${gap}` : gap}</td><td><span className={`gap-status ${gap < 0 ? "needs-work" : gap > 0 ? "exceeds" : "on-track"}`}>{gap < 0 ? (th ? "ต้องพัฒนา" : "Needs Development") : gap > 0 ? (th ? "เกินเป้าหมาย" : "Exceeds") : (th ? "ตามเป้าหมาย" : "On Track")}</span></td></tr>; })}</tbody></table></div></article>
      </section>

      <section className="strengths-strip employee-card"><strong>{th ? "จุดแข็ง" : "Strengths"}</strong><div><span className="strength-chip blue-chip">{th ? "รับผิดชอบ" : "Take Ownership"}</span><span className="strength-chip green-chip">{th ? "ปรับตัว" : "Adaptive"}</span><span className="strength-chip purple-chip">Programming & Code Quality</span><span className="strength-chip cyan-chip">Code Version Control</span></div><small>{th ? "พบ 4 จุดแข็ง" : "4 strengths identified"}</small></section>

      <section className="development-section"><h2>{th ? "ด้านที่ควรพัฒนา" : "Development Areas"}</h2><div className="development-grid">{developmentAreas.map((area) => <article className="employee-card development-card" key={area.name}><div className="development-heading"><span className="kpi-icon amber">{area.icon}</span><div><strong>{area.name}</strong><small>{th ? "ช่องว่าง" : "Gap"}: <b>{area.gap}</b></small></div></div><div className="development-score"><span>{th ? "คะแนน" : "Score"}</span><strong>{area.score}</strong></div><div className="mini-progress"><span style={{ width: "67%" }} /></div><Link href={`${basePath}/my-idp`} className="employee-button soft-button full-button">{th ? "สร้าง IDP →" : "Create IDP →"}</Link></article>)}</div></section>

      <article className="employee-card recommended-plan"><div className="card-title-row"><div><h2>{th ? "แผนพัฒนาที่แนะนำ" : "Recommended Development Plan"}</h2><p>{th ? "แผนพัฒนาที่สอดคล้องกับช่องว่างสมรรถนะของคุณ" : "A development plan based on your competency gaps."}</p></div><Link className="employee-button primary-button" href={`${basePath}/my-idp`}>{th ? "ดู IDP ทั้งหมด →" : "View Full IDP →"}</Link></div><div className="recommended-plan-row"><span className="plan-icon">✦</span><div><strong>{th ? "พัฒนาทักษะการวางแผนโครงการ" : "Project Planning Development"}</strong><small>{th ? "แนะนำสำหรับ: People, Adaptive, Result" : "Recommended for: People, Adaptive, Result"}</small></div><span className="table-tag blue-tag">{th ? "AI แนะนำ" : "AI Recommended"}</span><Link href={`${basePath}/my-idp/idp-detail`} className="employee-button soft-button">{th ? "ดูแผน" : "View Plan"}</Link></div></article>
    </div>
  );
}

const idpGoals = [
  { title: "Develop Software Architecture Skills", description: "Improve ability to design scalable and maintainable systems", progress: 80, status: "In Progress", target: "30 Sep 2026" },
  { title: "Improve Leadership Capability", description: "Strengthen team coordination and mentoring skills", progress: 50, status: "In Progress", target: "31 Oct 2026" },
  { title: "Enhance Data Analysis Skills", description: "Improve analytical thinking and business data interpretation", progress: 70, status: "In Progress", target: "30 Nov 2026" },
  { title: "Improve Communication Skills", description: "Communicate more effectively with stakeholders and team members", progress: 100, status: "Completed", target: "31 Jul 2026" },
  { title: "Learn Cloud Technologies", description: "Build foundational cloud platform knowledge", progress: 0, status: "Not Started", target: "31 Dec 2026" },
];

type IdpTab = "goals" | "activities" | "resources" | "timeline";

export function EmployeeIdp() {
  const { language } = useLanguage();
  const pathname = usePathname();
  const isManager = pathname.startsWith("/manager");
  const basePath = isManager ? "/manager" : "/employee";
  const currentUser = getDemoUserForRole(isManager ? "manager" : "employee");
  const idpProgress = currentUser?.idpProgress ?? 65;
  const th = language === "th";
  const [tab, setTab] = useState<IdpTab>("goals");
  const tabs: { id: IdpTab; en: string; th: string }[] = [
    { id: "goals", en: "Goals & Progress", th: "เป้าหมายและความคืบหน้า" },
    { id: "activities", en: "Development Activities", th: "กิจกรรมการพัฒนา" },
    { id: "resources", en: "Learning Resources", th: "แหล่งเรียนรู้" },
    { id: "timeline", en: "Timeline", th: "ไทม์ไลน์" },
  ];
  return (
    <div className="employee-design employee-idp">
      <PageHeading title="My IDP" subtitle={th ? "จัดการและติดตามแผนพัฒนารายบุคคลของคุณ" : "Manage and track your individual development plan."} action={<Link href={`${basePath}/my-idp/idp-detail`} className="employee-button outline-button">＋ {th ? "สร้าง IDP ใหม่" : "Create New IDP"}</Link>} />
      <section className="idp-kpis">
        <article className="employee-card idp-progress-kpi"><ProgressRing value={idpProgress} /><div><small>{th ? "ความคืบหน้าโดยรวม" : "Overall Progress"}</small><strong>{th ? "กำลังดำเนินการ" : "In Progress"}</strong></div></article>
        <article className="employee-card idp-kpi"><small>{th ? "IDP ที่กำลังทำ" : "Active IDP"}</small><strong>1</strong><span>{th ? "แผน" : "Plan"}</span><Link href={`${basePath}/my-idp/idp-detail`}>{th ? "ดูรายละเอียด ›" : "View Details ›"}</Link></article>
        <article className="employee-card idp-kpi"><small>{th ? "เป้าหมายที่สำเร็จ" : "Completed Goals"}</small><strong>4</strong><span>{th ? "เป้าหมายสำเร็จ" : "Goals achieved"}</span><Link href={`${basePath}/my-idp/idp-detail`}>{th ? "ดูรายละเอียด ›" : "View Details ›"}</Link></article>
        <article className="employee-card idp-kpi"><small>{th ? "วันครบกำหนด" : "Target Completion"}</small><strong className="idp-date">31 Dec 2026</strong><span>{th ? "เหลืออีก 66 วัน" : "66 days remaining"}</span><Link href="#idp-goals">{th ? "ดูไทม์ไลน์ ›" : "View Timeline ›"}</Link></article>
      </section>
      <section className="employee-card active-idp-overview">
        <div className="overview-main"><div className="card-title-row"><div><h2>{th ? "ภาพรวม IDP ที่กำลังทำ" : "Active IDP Overview"}</h2><h3>IDP - 2026 <span className="primary-tag">{th ? "แผนหลัก" : "Primary"}</span></h3><p>{th ? "แผนพัฒนาอาชีพสำหรับ Senior Software Engineer" : "Development plan for career growth as Senior Software Engineer"}</p></div><div className="goal-counts"><div><strong>6</strong><span>{th ? "เป้าหมาย" : "Goals"}</span></div><div><strong>4</strong><span>{th ? "กำลังทำ" : "In Progress"}</span></div><div><strong>2</strong><span>{th ? "สำเร็จ" : "Completed"}</span></div><div><strong>0</strong><span>{th ? "ล่าช้า" : "Overdue"}</span></div></div></div><div className="idp-meta"><div><small>{th ? "วันเริ่มต้น" : "Start Date"}</small><strong>1 Jun 2026</strong></div><div><small>{th ? "วันสิ้นสุด" : "End Date"}</small><strong>31 Dec 2026</strong></div><div><small>{th ? "อนุมัติโดย" : "Approved By"}</small><strong>Admin</strong></div></div><div className="idp-overall-progress"><div><span>{th ? "ความคืบหน้าโดยรวม" : "Overall Progress"}</span><strong>{idpProgress}%</strong></div><div className="mini-progress"><span style={{ width: `${idpProgress}%` }} /></div></div></div>
        <Link href={`${basePath}/my-idp/idp-detail`} className="employee-button primary-button overview-action">{th ? "ดูแผน IDP →" : "View IDP Plan →"}</Link>
      </section>
      <section className="employee-card idp-goals-card" id="idp-goals">
        <div className="idp-tabs" role="tablist" aria-label={th ? "ส่วนของ IDP" : "IDP sections"}>{tabs.map((item) => <button key={item.id} role="tab" aria-selected={tab === item.id} className={tab === item.id ? "active" : ""} onClick={() => setTab(item.id)}>{th ? item.th : item.en}</button>)}</div>
        {tab === "goals" ? <div className="idp-goal-list"><div className="idp-goal-header"><span>{th ? "เป้าหมาย" : "Goal"}</span><span>{th ? "ความคืบหน้า" : "Progress"}</span><span>{th ? "สถานะ" : "Status"}</span><span>{th ? "กำหนดส่ง" : "Target Date"}</span><span /></div>{idpGoals.map((goal) => <div className="idp-goal-row" key={goal.title}><div className="goal-description"><strong>{goal.title}</strong><small>{goal.description}</small></div><div className="goal-progress"><div><span>{th ? "ความคืบหน้า" : "Progress"}</span><b>{goal.progress}%</b></div><div className="mini-progress"><span className={goal.status === "Completed" ? "completed-fill" : ""} style={{ width: `${goal.progress}%` }} /></div></div><span className={`table-tag ${goal.status === "Completed" ? "green-tag" : goal.status === "Not Started" ? "gray-tag" : "blue-tag"}`}>{th ? goal.status === "Completed" ? "สำเร็จ" : goal.status === "Not Started" ? "ยังไม่เริ่ม" : "กำลังทำ" : goal.status}</span><span className="goal-date">{goal.target}</span><Link href={`${basePath}/my-idp/idp-detail`} className="goal-more" aria-label={`View ${goal.title}`}>⋮</Link></div>)}<Link href={`${basePath}/my-idp/idp-detail`} className="view-all-goals">{th ? "ดูเป้าหมายทั้งหมด →" : "View All Goals →"}</Link></div> : <div className="idp-tab-content">{tab === "activities" ? <><h3>{th ? "กิจกรรมการพัฒนา" : "Development Activities"}</h3><p>{th ? "ติดตามการโค้ช, OJT และกิจกรรมที่ช่วยให้บรรลุเป้าหมาย" : "Track coaching, OJT, and activities that support your goals."}</p><Link href={`${basePath}/my-idp/activity-detail`} className="employee-button soft-button">{th ? "ดูกิจกรรม" : "View Activities"} →</Link></> : tab === "resources" ? <><h3>{th ? "แหล่งเรียนรู้" : "Learning Resources"}</h3><p>{th ? "หลักสูตรและแหล่งเรียนรู้ที่แนะนำสำหรับแผน IDP ของคุณ" : "Courses and learning resources recommended for your IDP."}</p><Link href={`${basePath}/my-learning`} className="employee-button soft-button">{th ? "ไปที่การเรียนรู้" : "Go to Learning"} →</Link></> : <><h3>{th ? "ไทม์ไลน์ IDP" : "IDP Timeline"}</h3><p>{th ? "1 มิ.ย. 2026 · เริ่มแผน — 31 ธ.ค. 2026 · วันครบกำหนด" : "1 Jun 2026 · Plan started — 31 Dec 2026 · Target completion"}</p><div className="mini-progress"><span style={{ width: "65%" }} /></div></>}</div>}
      </section>
    </div>
  );
}
