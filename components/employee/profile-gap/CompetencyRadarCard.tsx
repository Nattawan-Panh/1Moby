import type { TextFunction } from "./myCompetencyProfileTypes";

type CompetencyRadarCardProps = {
  text: TextFunction;
};

export default function CompetencyRadarCard({ text }: CompetencyRadarCardProps) {
  return (
    <section className="card competency-profile-card competency-radar-card">
      <div className="competency-profile-card-header">
        <h2>{text({ th: "Competency Radar Chart", en: "Competency Radar Chart" })}</h2>
        <span title="Radar chart compares current level and expected level">ⓘ</span>
      </div>

      <div className="competency-profile-radar-wrap">
        <svg className="competency-profile-radar" viewBox="0 0 360 320" role="img" aria-label="Competency radar chart">
          <polygon points="180,36 285,78 324,178 252,282 108,282 36,178 75,78" className="profile-radar-grid" />
          <polygon points="180,70 245,100 274,176 224,236 136,238 88,176 116,104" className="profile-radar-current" />
          <polygon points="180,52 268,88 300,178 238,260 122,260 60,178 92,88" className="profile-radar-expected" />

          <circle cx="180" cy="178" r="34" className="profile-radar-circle" />
          <circle cx="180" cy="178" r="68" className="profile-radar-circle" />
          <circle cx="180" cy="178" r="102" className="profile-radar-circle" />

          <line x1="180" y1="36" x2="180" y2="282" />
          <line x1="75" y1="78" x2="252" y2="282" />
          <line x1="285" y1="78" x2="108" y2="282" />
          <line x1="36" y1="178" x2="324" y2="178" />

          <text x="180" y="24" textAnchor="middle">Create Impact</text>
          <text x="297" y="76" textAnchor="start">Take Ownership</text>
          <text x="334" y="182" textAnchor="start">Adaptive</text>
          <text x="260" y="304" textAnchor="middle">Collaboration</text>
          <text x="100" y="304" textAnchor="middle">Technical Skill</text>
          <text x="26" y="184" textAnchor="end">Communication</text>
          <text x="64" y="76" textAnchor="end">Quality Delivery</text>
        </svg>
      </div>

      <div className="competency-profile-chart-legend">
        <span><i className="profile-legend-current" /> {text({ th: "Current Level", en: "Current Level" })}</span>
        <span><i className="profile-legend-expected" /> {text({ th: "Expected Level", en: "Expected Level" })}</span>
      </div>

      <div className="competency-profile-radar-summary">
        <div>
          <span>★</span>
          <p>{text({ th: "Overall Strength", en: "Overall Strength" })}</p>
          <strong>Collaboration</strong>
        </div>
        <div>
          <span>⚠</span>
          <p>{text({ th: "Main Gap", en: "Main Gap" })}</p>
          <strong>Technical Skill</strong>
        </div>
      </div>
    </section>
  );
}
