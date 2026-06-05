"use client";

import Link from "next/link";
import { pageDefinitions } from "@/data/pages";
import { useLanguage } from "@/providers/LanguageProvider";
import { PageHeader } from "@/components/layout/PageHeader";
import { progressWidth } from "@/lib/utils";

export function PageRenderer({ pageId }: { pageId: string }) {
  const { text } = useLanguage();
  const page = pageDefinitions[pageId];

  if (!page) {
    return (
      <div className="card">
        <h1>Page not found</h1>
        <p>This demo page is not registered.</p>
      </div>
    );
  }

  return (
    <>
      <PageHeader title={text(page.title)} description={text(page.description)} actions={page.actions} />

      <section className="kpi-grid">
        {page.kpis.map((kpi) => (
          <div className="kpi-card" key={text(kpi.label)}>
            <div className="kpi-label">{text(kpi.label)}</div>
            <div className="kpi-value">{kpi.value}</div>
            <div className="kpi-trend">{kpi.trend}</div>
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
                    <td><strong>{row.name}</strong></td>
                    <td>{row.owner}</td>
                    <td><span className="badge">{row.status}</span></td>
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
            <h3>{text({ th: "AI Insight / Workflow", en: "AI Insight / Workflow" })}</h3>
            <p>{text({ th: "Assessment → Competency Score → Gap Analysis → AI Recommended IDP / Course → Self-enrollment → Progress Tracking", en: "Assessment → Competency Score → Gap Analysis → AI Recommended IDP / Course → Self-enrollment → Progress Tracking" })}</p>
            <div className="fake-chart" aria-label="Demo chart">
              <span style={{ height: "45%" }} /><span style={{ height: "68%" }} /><span style={{ height: "82%" }} /><span style={{ height: "55%" }} /><span style={{ height: "92%" }} />
            </div>
          </div>

          <div className="card">
            <h3>{text({ th: "การเชื่อมต่อหน้า", en: "Connected Actions" })}</h3>
            <div className="btn-row">
              {page.actions.map((action, index) => (
                <Link key={`${action.href}-${index}`} className={`btn ${index === 0 ? "primary" : index === 1 ? "warning" : "secondary"}`} href={action.href}>
                  {text(action.label)}
                </Link>
              ))}
            </div>
          </div>

          <div className="card">
            <h3>{text({ th: "Heatmap ตัวอย่าง", en: "Sample Heatmap" })}</h3>
            <div className="heatmap">
              {Array.from({ length: 10 }).map((_, index) => (
                <div key={index} className={`heat-cell ${index % 3 === 0 ? "warn" : index % 4 === 0 ? "good" : ""}`}>{index % 3 === 0 ? "Gap" : index % 4 === 0 ? "Strong" : "OK"}</div>
              ))}
            </div>
          </div>
        </aside>
      </section>

      <div className="footer-note">1Moby Competency Assessment & LMS Engagement System • Frontend demo with mock data</div>
    </>
  );
}
