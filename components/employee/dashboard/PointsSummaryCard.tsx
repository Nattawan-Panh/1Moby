import Link from "next/link";
import type { TextFunction } from "./dashboardTypes";

type PointsSummaryCardProps = {
  text: TextFunction;
};

export default function PointsSummaryCard({ text }: PointsSummaryCardProps) {
  return (
    <section className="employee-points-card">
      <div className="employee-side-card-header">
        <h2>⭐ {text({ th: "สรุปคะแนน", en: "Points Summary" })}</h2>

        <Link href="/employee/points-badges">
          {text({ th: "ดูทั้งหมด", en: "View All" })}
        </Link>
      </div>

      <p>{text({ th: "คะแนนสะสมทั้งหมด", en: "Total Points" })}</p>

      <div className="employee-points-value">
        <strong>1,250</strong>
        <span>pts</span>
      </div>

      <div className="employee-expiring-points">
        <span>{text({ th: "ใกล้หมดอายุ", en: "Expiring Soon" })}</span>
        <b>150 pts</b>
        <div className="employee-progress-line">
          <span style={{ width: "42%" }} />
        </div>
      </div>

      <Link className="employee-side-primary-button" href="/employee/points-badges">
        {text({ th: "ดูคะแนน", en: "View Points" })}
      </Link>
    </section>
  );
}
