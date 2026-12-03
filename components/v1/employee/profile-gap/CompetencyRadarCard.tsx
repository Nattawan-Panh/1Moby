import { useV1Data, type V1Any } from "@/components/v1/data";
import { V1Radar } from "@/components/v1/radar";
import type { TextFunction } from "./myCompetencyProfileTypes";

type CompetencyRadarCardProps = {
  text: TextFunction;
};

export default function CompetencyRadarCard({ text }: CompetencyRadarCardProps) {
  const { radar } = useV1Data<V1Any>();
  return (
    <section className="card competency-profile-card competency-radar-card">
      <div className="competency-profile-card-header">
        <h2>{text({ th: "Competency Radar Chart", en: "Competency Radar Chart" })}</h2>
        <span title="Radar chart compares current level and expected level">ⓘ</span>
      </div>

      <div className="competency-profile-radar-wrap">
        <V1Radar
          className="competency-profile-radar"
          prefix="profile-radar"
          labels={radar.labels}
          current={radar.current}
          expected={radar.expected}
          width={300}
          height={280}
        />
      </div>

      <div className="competency-profile-chart-legend">
        <span><i className="profile-legend-current" /> {text({ th: "Current Level", en: "Current Level" })}</span>
        <span><i className="profile-legend-expected" /> {text({ th: "Expected Level", en: "Expected Level" })}</span>
      </div>

      <div className="competency-profile-radar-summary">
        <div>
          <span>★</span>
          <p>{text({ th: "Overall Strength", en: "Overall Strength" })}</p>
          <strong>{radar.strength}</strong>
        </div>
        <div>
          <span>⚠</span>
          <p>{text({ th: "Main Gap", en: "Main Gap" })}</p>
          <strong>{radar.mainGap}</strong>
        </div>
      </div>
    </section>
  );
}
