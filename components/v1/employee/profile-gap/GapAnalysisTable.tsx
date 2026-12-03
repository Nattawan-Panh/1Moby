import Link from "next/link";
import type { GapPriority, TextFunction } from "./myCompetencyProfileTypes";

import { useV1Data } from "@/components/v1/data";
type GapAnalysisTableProps = {
  text: TextFunction;
};

function getPriorityClass(priority: GapPriority) {
  if (priority === "High") return "priority-high";
  if (priority === "Medium") return "priority-medium";
  if (priority === "Low") return "priority-low";
  return "priority-no-gap";
}

function getPriorityLabel(priority: GapPriority, text: TextFunction) {
  const labels: Record<GapPriority, { th: string; en: string }> = {
    High: { th: "High", en: "High" },
    Medium: { th: "Medium", en: "Medium" },
    Low: { th: "Low", en: "Low" },
    "No Gap": { th: "No Gap", en: "No Gap" },
  };

  return text(labels[priority]);
}

export default function GapAnalysisTable({ text }: GapAnalysisTableProps) {
  const { competencyGapRows } = useV1Data<typeof import("./myCompetencyProfileData")>();
  return (
    <section className="card competency-profile-card competency-gap-card">
      <div className="competency-profile-card-header">
        <div>
          <h2>{text({ th: "Gap Analysis", en: "Gap Analysis" })}</h2>
          <p>{text({ th: "เปรียบเทียบ Expected Level กับ Actual Score", en: "Compare Expected Level with Actual Score." })}</p>
        </div>
      </div>

      <div className="competency-profile-table-wrap">
        <table className="status-table competency-gap-table">
          <thead>
            <tr>
              <th>{text({ th: "Competency", en: "Competency" })}</th>
              <th>{text({ th: "Expected Level", en: "Expected Level" })}</th>
              <th>{text({ th: "Actual Score", en: "Actual Score" })}</th>
              <th>{text({ th: "Gap Score", en: "Gap Score" })}</th>
              <th>{text({ th: "Gap Priority", en: "Gap Priority" })}</th>
            </tr>
          </thead>
          <tbody>
            {competencyGapRows.map((row) => (
              <tr key={row.competency.en}>
                <td>
                  <Link href={row.href ?? "#"} style={{ color: "inherit" }}><strong>{text(row.competency)}</strong></Link>
                  <span>{text(row.type)}</span>
                </td>
                <td>{row.expectedLevel}</td>
                <td>{row.actualScore}</td>
                <td>{row.gapScore}</td>
                <td>
                  <span className={`competency-priority ${getPriorityClass(row.priority)}`}>
                    {getPriorityLabel(row.priority, text)}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="competency-profile-scale-note">
        {text({ th: "Scale: 1 (Low) – 4 (High)", en: "Scale: 1 (Low) – 4 (High)" })}
      </p>
    </section>
  );
}
