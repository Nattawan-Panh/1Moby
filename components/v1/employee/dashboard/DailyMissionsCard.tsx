import Link from "next/link";
import type { TextFunction } from "./dashboardTypes";

import { useV1Data, type V1Bag, type V1Any } from "@/components/v1/data";
type DailyMissionsCardProps = {
  text: TextFunction;
};



export default function DailyMissionsCard({ text }: DailyMissionsCardProps) {
  const { missions } = useV1Data<V1Bag>();
  return (
    <section className="card employee-card employee-side-card">
      <div className="employee-side-card-header">
        <h2>◎ {text({ th: "ภารกิจประจำวัน", en: "Daily Missions" })}</h2>
        <span>{missions.filter((m: { done: boolean }) => m.done).length}/{missions.length}</span>
      </div>

      <div className="employee-mission-list">
        {missions.map((mission) => (
          <div key={mission.title.en} className={mission.done ? "employee-mission done" : "employee-mission"}>
            <span>{mission.done ? "✓" : ""}</span>
            <p>{text(mission.title)}</p>
          </div>
        ))}
      </div>

      <div className="employee-progress-line employee-mission-progress">
        <span style={{ width: `${missions.length ? (missions.filter((m: { done: boolean }) => m.done).length / missions.length) * 100 : 0}%` }} />
      </div>

      <Link className="employee-text-link" href="/me/missions">
        {text({ th: "ดูภารกิจทั้งหมด", en: "View Missions" })} →
      </Link>
    </section>
  );
}
