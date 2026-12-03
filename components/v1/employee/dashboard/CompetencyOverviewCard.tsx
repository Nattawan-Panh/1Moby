import Link from "next/link";
import type { TextFunction } from "./dashboardTypes";
import { useV1Data, type V1Bag, type V1Any } from "@/components/v1/data";
import { V1Radar } from "@/components/v1/radar";

type CompetencyOverviewCardProps = {
  text: TextFunction;
};

export default function CompetencyOverviewCard({ text }: CompetencyOverviewCardProps) {
  const { radar } = useV1Data<V1Any>();
  return (
    <section className="card employee-card employee-competency-card">
      <div className="employee-card-header">
        <h2>{text({ th: "ภาพรวมสมรรถนะของฉัน", en: "My Competency Overview" })}</h2>
      </div>

      <div className="employee-radar-wrap">
        <V1Radar className="employee-radar" labels={radar.labels} current={radar.current} expected={radar.expected} />
      </div>

      <div className="employee-chart-legend">
        <span><i className="legend-current" /> {text({ th: "ระดับปัจจุบัน", en: "Current Level" })}</span>
        <span><i className="legend-expected" /> {text({ th: "ระดับคาดหวัง", en: "Expected Level" })}</span>
      </div>

      <Link className="btn secondary employee-full-button" href="/me/profile">
        {text({ th: "ดูโปรไฟล์และ Gap", en: "View Profile & Gap" })} →
      </Link>
    </section>
  );
}
