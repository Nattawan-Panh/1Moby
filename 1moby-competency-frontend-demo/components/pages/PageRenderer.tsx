"use client";

import Link from "next/link";
import { pageDefinitions } from "@/data/pages";
import { useLanguage } from "@/providers/LanguageProvider";
import { PageHeader } from "@/components/layout/PageHeader";
import { progressWidth } from "@/lib/utils";

// Only translate plain-string data for the employee dashboard.
// Other pages using PageRenderer retain their original data and behavior.
const dashboardTranslations: Record<string, string> = {
  Active: "กำลังดำเนินการ",
  Pending: "รอดำเนินการ",
  Completed: "เสร็จสิ้น",
  "In Progress": "กำลังดำเนินการ",
  "Not Started": "ยังไม่เริ่ม",
  "On Track": "เป็นไปตามแผน",
  Overdue: "เกินกำหนด",
  High: "สูง",
  Medium: "ปานกลาง",
  Low: "ต่ำ",
  Employee: "พนักงาน",
  Manager: "ผู้จัดการ",
  Admin: "ผู้ดูแลระบบ",
  Assessment: "การประเมิน",
  "Competency Profile": "โปรไฟล์สมรรถนะ",
  "My IDP": "แผนพัฒนารายบุคคล",
  "My Learning": "การเรียนรู้ของฉัน",
};

// Additional translations apply only to the Employee My Assessment page.
const assessmentTranslations: Record<string, string> = {
  Active: "กำลังใช้งาน",
  "Due soon": "ใกล้ครบกำหนด",
  Alert: "แจ้งเตือน",
  "In Progress": "กำลังดำเนินการ",
  Pending: "รอดำเนินการ",
  Completed: "เสร็จสิ้น",
  "Core Competency Assessment": "การประเมินสมรรถนะหลัก",
  "Functional Skill Assessment": "การประเมินทักษะตามสายงาน",
  "Manager Evaluation": "การประเมินโดยผู้จัดการ",
  Manager: "ผู้จัดการ",
};

// Plain-string translations scoped to Employee My Competency Profile only.
const competencyProfileTranslations: Record<string, string> = {
  "Create Impact": "สร้างผลกระทบเชิงบวก",
  "Take Ownership": "รับผิดชอบงานอย่างเต็มที่",
  "Project Execution": "การดำเนินโครงการ",
  Strength: "จุดแข็ง",
  "Medium Gap": "ช่องว่างระดับปานกลาง",
  "High Gap": "ช่องว่างระดับสูง",
  Core: "สมรรถนะหลัก",
  Functional: "สมรรถนะตามสายงาน",
  Priority: "เร่งด่วน",
  Top: "โดดเด่น",
  Ready: "พร้อมใช้งาน",
};

// Plain-string translations scoped to Employee My IDP only.
const idpTranslations: Record<string, string> = {
  Plans: "แผน",
  Files: "ไฟล์",
  "Need review": "ต้องตรวจสอบ",
  "Project Planning Development": "พัฒนาทักษะการวางแผนโครงการ",
  "Coaching: Take Ownership": "การโค้ช: รับผิดชอบงานอย่างเต็มที่",
  "OJT: Quality Delivery": "การฝึกปฏิบัติงานจริง: ส่งมอบงานอย่างมีคุณภาพ",
  "In Progress": "กำลังดำเนินการ",
  "Not Started": "ยังไม่เริ่ม",
  Completed: "เสร็จสิ้น",
  "AI Recommended": "AI แนะนำ",
  Manager: "ผู้จัดการ",
  Employee: "พนักงาน",
};

// Remaining Employee pages share one small translation dictionary.
// Only applies to employee-* pages, never manager/admin pages.
const employeeExtraTranslations: Record<string, string> = {
  "Create Impact": "สร้างผลกระทบเชิงบวก",
  "Adaptive Learning": "การเรียนรู้แบบปรับตัว",
  "Reward Pickup": "รับของรางวัล",
  "Effective Team Communication": "การสื่อสารในทีมอย่างมีประสิทธิภาพ",
  "Project Planning Foundation": "พื้นฐานการวางแผนโครงการ",
  "Ownership Mindset at Work": "แนวคิดการรับผิดชอบงาน",
  "Complete one lesson": "เรียนให้จบหนึ่งบทเรียน",
  "Pass one quiz": "ทำแบบทดสอบให้ผ่านหนึ่งชุด",
  "Update IDP progress": "อัปเดตความคืบหน้า IDP",
  "1Moby T-Shirt": "เสื้อยืด 1Moby",
  "Coffee Voucher": "คูปองกาแฟ",
  "Learning Gift Set": "ชุดของขวัญเพื่อการเรียนรู้",
  "Continue": "เรียนต่อ",
  "Enrolled": "ลงทะเบียนแล้ว",
  "Self-Enrolled": "ลงทะเบียนด้วยตนเอง",
  "From Gap": "จากช่องว่างสมรรถนะ",
  "Issued": "ออกให้แล้ว",
  "Daily": "รายวัน",
  "Weekly": "รายสัปดาห์",
  "Today": "วันนี้",
  "This week": "สัปดาห์นี้",
  "Redeemed": "แลกแล้ว",
  "30 days": "30 วัน",
  "Pending Pickup": "รอรับของรางวัล",
  "Available": "พร้อมแลก",
  "Pending Approval": "รออนุมัติ",
  "Catalog": "รายการรางวัล",
  "Items": "รายการ",
  "Review": "ตรวจสอบ",
  "New": "ใหม่",
  "Due": "ครบกำหนด",
  "Updates": "อัปเดต",
  "Pickup": "รับของรางวัล",
  "Active": "กำลังใช้งาน",
  "Pending": "รอดำเนินการ",
  "Completed": "เสร็จสิ้น",
  "In Progress": "กำลังดำเนินการ",
  "Not Started": "ยังไม่เริ่ม",
  "AI Recommended": "AI แนะนำ",
  "System": "ระบบ",
  "Admin": "ผู้ดูแลระบบ",
  "Manager": "ผู้จัดการ",
  "Employee": "พนักงาน",
  "AI": "AI",
  "Ready": "พร้อม",
};

export function PageRenderer({ pageId }: { pageId: string }) {
  const { text, language } = useLanguage();
  const isManagerPersonalPage =
    pageId.startsWith("manager-my-") ||
    ["manager-missions", "manager-notifications", "manager-points-badges", "manager-rewards"].some(
      (prefix) => pageId === prefix || pageId.startsWith(`${prefix}-`),
    );
  const sharedPageId = isManagerPersonalPage ? pageId.replace(/^manager-/, "employee-") : pageId;
  const page = pageDefinitions[sharedPageId] ?? pageDefinitions[pageId];
  const isEmployeeDashboard = sharedPageId === "employee-dashboard";
  const isEmployeeAssessment = sharedPageId === "employee-my-assessment";
  const isEmployeeCompetencyProfile = sharedPageId === "employee-my-competency-profile";
  const isEmployeeIdp = sharedPageId === "employee-my-idp";
  const roleHref = (href: string) => isManagerPersonalPage
    ? href.replace(/^\/employee(?=\/|$)/, "/manager")
    : href;
  const displayText = (value: string) => {
    if (language !== "th") return value;
    if (isEmployeeDashboard) return dashboardTranslations[value] ?? employeeExtraTranslations[value] ?? value;
    if (isEmployeeAssessment) return assessmentTranslations[value] ?? employeeExtraTranslations[value] ?? value;
    if (isEmployeeCompetencyProfile) return competencyProfileTranslations[value] ?? employeeExtraTranslations[value] ?? value;
    if (isEmployeeIdp) return idpTranslations[value] ?? employeeExtraTranslations[value] ?? value;
    if (sharedPageId.startsWith("employee-")) return employeeExtraTranslations[value] ?? value;
    return value;
  };

  if (!page) {
    return (
      <div className="card">
        <h1>{text({ th: "ไม่พบหน้า", en: "Page not found" })}</h1>
        <p>{text({ th: "ยังไม่ได้ลงทะเบียนหน้านี้ในระบบตัวอย่าง", en: "This demo page is not registered." })}</p>
      </div>
    );
  }

  return (
    <>
      <PageHeader
        title={text(page.title)}
        description={text(page.description)}
        actions={page.actions.map((action) => ({ ...action, href: roleHref(action.href) }))}
      />

      <section className="kpi-grid">
        {page.kpis.map((kpi) => (
          <div className="kpi-card" key={text(kpi.label)}>
            <div className="kpi-label">{text(kpi.label)}</div>
            <div className="kpi-value">{kpi.value}</div>
            <div className="kpi-trend">{displayText(kpi.trend)}</div>
          </div>
        ))}
      </section>

      <section className="page-grid">
        <div className="stack">
          <div className="card">
            <h2>{text({ th: "ข้อมูลหลัก", en: "Main Records" })}</h2>
            <table className="status-table">
              <thead>
                <tr>
                  <th>{text({ th: "รายการ", en: "Item" })}</th>
                  <th>{text({ th: "ประเภท/เจ้าของ", en: "Type / Owner" })}</th>
                  <th>{text({ th: "สถานะ", en: "Status" })}</th>
                  <th>{text({ th: "ความคืบหน้า", en: "Progress" })}</th>
                </tr>
              </thead>
              <tbody>
                {page.rows.map((row) => (
                  <tr key={`${page.id}-${row.name}`}>
                    <td><strong>{displayText(row.name)}</strong></td>
                    <td>{displayText(row.owner)}</td>
                    <td><span className="badge">{displayText(row.status)}</span></td>
                    <td>
                      <div style={{ display: "grid", gap: 6 }}>
                        <span>{row.progress}</span>
                        <div className="progress-line"><span style={{ width: progressWidth(row.progress) }} /></div>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {page.sections.map((section, index) => (
            <div className={`card ${index === page.sections.length - 1 && page.tags.some((tag) => ["idp", "learning", "course", "competency gap", "competency"].includes(tag)) ? "ai-panel" : ""}`} key={text(section.title)}>
              <h2>{text(section.title)}</h2>
              <p>{text(section.body)}</p>
              <ul className="list">
                {section.items.map((item) => <li key={text(item)}>✓ <span>{text(item)}</span></li>)}
              </ul>
            </div>
          ))}
        </div>

        <aside className="stack">
          <div className="card ai-panel">
            <h3>{text({ th: "ข้อมูลเชิงลึก AI / ขั้นตอนการทำงาน", en: "AI Insight / Workflow" })}</h3>
            <p>{text({ th: "การประเมิน → คะแนนสมรรถนะ → วิเคราะห์ช่องว่าง → AI แนะนำแผนพัฒนา/หลักสูตร → ลงทะเบียนเรียนด้วยตนเอง → ติดตามความคืบหน้า", en: "Assessment → Competency Score → Gap Analysis → AI Recommended IDP / Course → Self-enrollment → Progress Tracking" })}</p>
            <div className="fake-chart" aria-label="Demo chart">
              <span style={{ height: "45%" }} /><span style={{ height: "68%" }} /><span style={{ height: "82%" }} /><span style={{ height: "55%" }} /><span style={{ height: "92%" }} />
            </div>
          </div>

          <div className="card">
            <h3>{text({ th: "การเชื่อมต่อหน้า", en: "Connected Actions" })}</h3>
            <div className="btn-row">
              {page.actions.map((action, index) => (
                <Link key={`${action.href}-${index}`} className={`btn ${index === 0 ? "primary" : index === 1 ? "warning" : "secondary"}`} href={roleHref(action.href)}>
                  {text(action.label)}
                </Link>
              ))}
            </div>
          </div>

          <div className="card">
            <h3>{text({ th: "Heatmap ตัวอย่าง", en: "Sample Heatmap" })}</h3>
            <div className="heatmap">
              {Array.from({ length: 10 }).map((_, index) => (
                <div key={index} className={`heat-cell ${index % 3 === 0 ? "warn" : index % 4 === 0 ? "good" : ""}`}>
                  {index % 3 === 0 ? text({ th: "ช่องว่าง", en: "Gap" }) : index % 4 === 0 ? text({ th: "จุดแข็ง", en: "Strong" }) : "OK"}
                </div>
              ))}
            </div>
          </div>
        </aside>
      </section>

      <div className="footer-note">1Moby Competency Assessment & LMS Engagement System • {text({ th: "ระบบตัวอย่างส่วนหน้าโดยใช้ข้อมูลจำลอง", en: "Frontend demo with mock data" })}</div>
    </>
  );
}
