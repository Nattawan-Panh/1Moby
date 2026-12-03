import Link from "next/link";
import type { TextFunction } from "./dashboardTypes";

import { useV1Data, type V1Bag, type V1Any } from "@/components/v1/data";
type GapSummaryCardProps = {
  text: TextFunction;
};



export default function GapSummaryCard({ text }: GapSummaryCardProps) {
  const { gaps } = useV1Data<V1Bag>();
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
        <Link className="btn primary" href="/me/profile">
          {text({ th: "ดู Gap Detail", en: "View Profile & Gap" })}
        </Link>

        <Link className="btn secondary" href="/me/idp">
          {text({ th: "ดู IDP", en: "View IDP" })}
        </Link>
      </div>
    </section>
  );
}
