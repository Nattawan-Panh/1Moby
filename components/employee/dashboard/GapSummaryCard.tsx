import Link from "next/link";
import type { TextFunction } from "./dashboardTypes";

type GapSummaryCardProps = {
  text: TextFunction;
};

const gaps = [
  {
    name: { th: "Project Execution", en: "Project Execution" },
    gap: "1.50",
    priority: { th: "Medium", en: "Medium" },
  },
  {
    name: { th: "Data Management", en: "Data Management" },
    gap: "1.25",
    priority: { th: "Medium", en: "Medium" },
  },
  {
    name: { th: "Quality Delivery", en: "Quality Delivery" },
    gap: "0.75",
    priority: { th: "Low", en: "Low" },
  },
];

export default function GapSummaryCard({ text }: GapSummaryCardProps) {
  return (
    <section className="card employee-card employee-insight-card">
      <div className="employee-card-header">
        <div>
          <h2>Gap Summary</h2>
          <p>
            {text({
              th: "สรุปช่องว่างสมรรถนะที่ควรพัฒนาเป็นลำดับแรก",
              en: "Summary of competency gaps to prioritize for development.",
            })}
          </p>
        </div>
      </div>

      <div className="employee-gap-list">
        {gaps.map((item) => (
          <div key={item.name.en} className="employee-gap-item">
            <div>
              <strong>{text(item.name)}</strong>
              <span>
                {text({ th: "Priority", en: "Priority" })}: {text(item.priority)}
              </span>
            </div>

            <b>Gap {item.gap}</b>
          </div>
        ))}
      </div>

      <div className="btn-row employee-card-actions">
        <Link className="btn primary" href="/employee/profile-gap">
          {text({ th: "ดู Gap Detail", en: "View Profile & Gap" })}
        </Link>

        <Link className="btn secondary" href="/employee/idp">
          {text({ th: "ดู IDP", en: "View IDP" })}
        </Link>
      </div>
    </section>
  );
}
