import Link from "next/link";
import { upcomingItems } from "./myLearningData";
import type { TextFunction } from "./myLearningTypes";

type UpcomingLearningPanelProps = {
  text: TextFunction;
};

export default function UpcomingLearningPanel({ text }: UpcomingLearningPanelProps) {
  return (
    <section className="card my-learning-side-card">
      <div className="my-learning-side-header row">
        <h2>🗓️ {text({ th: "กำหนดการใกล้ถึง", en: "Upcoming" })}</h2>
        <Link href="/employee/learning">{text({ th: "ดูทั้งหมด", en: "View All" })}</Link>
      </div>

      <div className="my-learning-upcoming-list">
        {upcomingItems.map((item) => (
          <div key={item.title.en} className="my-learning-upcoming-item">
            <div>
              <strong>{text(item.title)}</strong>
              <p>{text(item.dueDate)}</p>
            </div>
            <span>{text(item.remaining)}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
