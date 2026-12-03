import Link from "next/link";
import type { TextFunction } from "./myLearningTypes";

import { useV1Data } from "@/components/v1/data";
type RecommendedFocusPanelProps = {
  text: TextFunction;
};

export default function RecommendedFocusPanel({ text }: RecommendedFocusPanelProps) {
  const { recommendedFocus } = useV1Data<typeof import("./myLearningData")>();
  return (
    <section className="card my-learning-side-card">
      <div className="my-learning-side-header row">
        <h2>🎯 {text({ th: "จุดที่แนะนำ", en: "Recommended Focus" })}</h2>
        <Link href="/me/profile">{text({ th: "ดูทั้งหมด", en: "View All" })}</Link>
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
