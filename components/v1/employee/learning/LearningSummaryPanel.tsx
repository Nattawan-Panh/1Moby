import type { TextFunction } from "./myLearningTypes";

import { useV1Data, type V1Bag, type V1Any } from "@/components/v1/data";
type LearningSummaryPanelProps = {
  text: TextFunction;
};



export default function LearningSummaryPanel({ text }: LearningSummaryPanelProps) {
  const { summaryItems } = useV1Data<V1Bag>();
  return (
    <section className="card my-learning-side-card my-learning-summary-card">
      <div className="my-learning-side-header">
        <h2>📊 {text({ th: "สรุปการเรียน", en: "Learning Summary" })}</h2>
      </div>

      <div className="my-learning-summary-list">
        {summaryItems.map((item) => (
          <div key={item.label.en}>
            <span>{item.icon}</span>
            <p>{text(item.label)}</p>
            <strong>{item.value}</strong>
          </div>
        ))}
      </div>
    </section>
  );
}
