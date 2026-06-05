import Link from "next/link";
import type { TextFunction } from "./dashboardTypes";

type DailyMissionsCardProps = {
  text: TextFunction;
};

const missions = [
  { title: { th: "เรียนให้ครบ 1 บทเรียน", en: "Complete 1 lesson" }, done: true },
  { title: { th: "ทำ Quiz 1 ครั้ง", en: "Pass 1 quiz" }, done: false },
  { title: { th: "อัปเดต IDP Progress", en: "Update IDP progress" }, done: false },
];

export default function DailyMissionsCard({ text }: DailyMissionsCardProps) {
  return (
    <section className="card employee-card employee-side-card">
      <div className="employee-side-card-header">
        <h2>◎ {text({ th: "ภารกิจประจำวัน", en: "Daily Missions" })}</h2>
        <span>1/3</span>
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
        <span style={{ width: "33%" }} />
      </div>

      <Link className="employee-text-link" href="/employee/missions">
        {text({ th: "ดูภารกิจทั้งหมด", en: "View Missions" })} →
      </Link>
    </section>
  );
}
