import type { TextFunction } from "./myLearningTypes";

type LearningSummaryPanelProps = {
  text: TextFunction;
};

const summaryItems = [
  { icon: "⏱️", label: { th: "ชั่วโมงเรียนทั้งหมด", en: "Total Learning Hours" }, value: "24h" },
  { icon: "📗", label: { th: "คอร์สที่ได้รับมอบหมาย", en: "Assigned Courses" }, value: "4" },
  { icon: "⭐", label: { th: "คอร์สแนะนำ", en: "Recommended" }, value: "6" },
  { icon: "✅", label: { th: "สำเร็จเดือนนี้", en: "Completed This Month" }, value: "2" },
];

export default function LearningSummaryPanel({ text }: LearningSummaryPanelProps) {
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
