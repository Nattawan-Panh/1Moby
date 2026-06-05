import Link from "next/link";
import { recommendedFocus } from "./myLearningData";
import type { TextFunction } from "./myLearningTypes";

type RecommendedFocusPanelProps = {
  text: TextFunction;
};

export default function RecommendedFocusPanel({ text }: RecommendedFocusPanelProps) {
  return (
    <section className="card my-learning-side-card">
      <div className="my-learning-side-header row">
        <h2>🎯 {text({ th: "จุดที่แนะนำ", en: "Recommended Focus" })}</h2>
        <Link href="/employee/profile-gap">{text({ th: "ดูทั้งหมด", en: "View All" })}</Link>
      </div>

      <div className="my-learning-focus-list">
        {recommendedFocus.map((item) => (
          <div key={item.title.en} className="my-learning-focus-item">
            <span className={`my-learning-focus-icon tone-${item.tone}`}>●</span>
            <div>
              <strong>{text(item.title)}</strong>
              <p>{text(item.detail)}</p>
            </div>
            <b className={`tone-${item.tone}`}>{text(item.priority)}</b>
          </div>
        ))}
      </div>
    </section>
  );
}
