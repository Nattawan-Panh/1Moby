import Link from "next/link";
import type { TextFunction } from "./dashboardTypes";

type CompetencyOverviewCardProps = {
  text: TextFunction;
};

export default function CompetencyOverviewCard({ text }: CompetencyOverviewCardProps) {
  return (
    <section className="card employee-card employee-competency-card">
      <div className="employee-card-header">
        <h2>{text({ th: "ภาพรวมสมรรถนะของฉัน", en: "My Competency Overview" })}</h2>
      </div>

      <div className="employee-radar-wrap">
        <svg className="employee-radar" viewBox="0 0 280 240" role="img" aria-label="Competency radar chart">
          <polygon points="140,32 226,70 248,150 190,215 90,215 32,150 54,70" className="radar-grid" />
          <polygon points="140,58 202,86 218,145 178,190 102,192 62,145 78,88" className="radar-current" />
          <polygon points="140,42 216,76 236,150 184,204 96,204 44,150 64,76" className="radar-expected" />

          <line x1="140" y1="32" x2="140" y2="218" />
          <line x1="54" y1="70" x2="226" y2="210" />
          <line x1="226" y1="70" x2="54" y2="210" />
          <line x1="32" y1="150" x2="248" y2="150" />

          <text x="140" y="22" textAnchor="middle">Adaptive</text>
          <text x="254" y="74" textAnchor="start">Collaboration</text>
          <text x="254" y="154" textAnchor="start">Technical</text>
          <text x="188" y="232" textAnchor="middle">Quality</text>
          <text x="92" y="232" textAnchor="middle">Analysis</text>
          <text x="26" y="154" textAnchor="end">People</text>
          <text x="26" y="74" textAnchor="end">Ownership</text>
        </svg>
      </div>

      <div className="employee-chart-legend">
        <span><i className="legend-current" /> {text({ th: "ระดับปัจจุบัน", en: "Current Level" })}</span>
        <span><i className="legend-expected" /> {text({ th: "ระดับคาดหวัง", en: "Expected Level" })}</span>
      </div>

      <Link className="btn secondary employee-full-button" href="/employee/profile-gap">
        {text({ th: "ดูโปรไฟล์และ Gap", en: "View Profile & Gap" })} →
      </Link>
    </section>
  );
}
