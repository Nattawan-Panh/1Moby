import Link from "next/link";
import type { TextFunction } from "./dashboardTypes";
import { useV1Data, type V1Bag, type V1Any } from "@/components/v1/data";

type PointsSummaryCardProps = {
  text: TextFunction;
};

export default function PointsSummaryCard({ text }: PointsSummaryCardProps) {
  const { points } = useV1Data<V1Any>();
  return (
    <section className="employee-points-card">
      <div className="employee-side-card-header">
        <h2>⭐ {text({ th: "สรุปคะแนน", en: "Points Summary" })}</h2>

        <Link href="/me/points">
          {text({ th: "ดูทั้งหมด", en: "View All" })}
        </Link>
      </div>

      <p>{text({ th: "คะแนนสะสมทั้งหมด", en: "Total Points" })}</p>

      <div className="employee-points-value">
        <strong>{points.balance.toLocaleString()}</strong>
        <span>pts</span>
      </div>

      <div className="employee-expiring-points">
        <span>{text({ th: "ใกล้หมดอายุ", en: "Expiring Soon" })}</span>
        <b>{points.expiring} pts</b>
        <div className="employee-progress-line">
          <span style={{ width: `${points.balance ? Math.min(100, (points.expiring / points.balance) * 100) : 0}%` }} />
        </div>
      </div>

      <Link className="employee-side-primary-button" href="/me/points">
        {text({ th: "ดูคะแนน", en: "View Points" })}
      </Link>
    </section>
  );
}
