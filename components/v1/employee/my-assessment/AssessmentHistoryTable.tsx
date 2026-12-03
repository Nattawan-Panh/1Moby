import Link from "next/link";
import type { AssessmentHistoryItem, TextFunction } from "./myAssessmentTypes";

import { useV1Data } from "@/components/v1/data";
type AssessmentHistoryTableProps = {
  text: TextFunction;
};

function getStatusLabel(status: AssessmentHistoryItem["status"]) {
  const labels: Record<AssessmentHistoryItem["status"], { th: string; en: string }> = {
    pending: { th: "Pending", en: "Pending" },
    "in-progress": { th: "In Progress", en: "In Progress" },
    submitted: { th: "Submitted", en: "Submitted" },
    "result-ready": { th: "Result Ready", en: "Result Ready" },
    overdue: { th: "Overdue", en: "Overdue" },
  };

  return labels[status];
}

export default function AssessmentHistoryTable({ text }: AssessmentHistoryTableProps) {
  const { assessmentHistory } = useV1Data<typeof import("./myAssessmentData")>();
  return (
    <section className="card my-assessment-history-card">
      <div className="my-assessment-card-header">
        <h2>{text({ th: "Assessment History", en: "Assessment History" })}</h2>
        <p>
          {text({
            th: "ประวัติการประเมินย้อนหลังและผลประเมินที่ประกาศแล้ว",
            en: "Past assessment cycles and published results.",
          })}
        </p>
      </div>

      <div className="my-assessment-table-wrap">
        <table className="status-table my-assessment-history-table">
          <thead>
            <tr>
              <th>{text({ th: "Cycle", en: "Cycle" })}</th>
              <th>{text({ th: "Period", en: "Period" })}</th>
              <th>{text({ th: "Type", en: "Type" })}</th>
              <th>{text({ th: "Status", en: "Status" })}</th>
              <th>{text({ th: "Submitted On", en: "Submitted On" })}</th>
              <th>{text({ th: "Result", en: "Result" })}</th>
              <th>{text({ th: "Actions", en: "Actions" })}</th>
            </tr>
          </thead>

          <tbody>
            {assessmentHistory.map((item) => (
              <tr key={item.id}>
                <td><strong>{item.cycle}</strong></td>
                <td>{item.period}</td>
                <td>{item.type}</td>
                <td>
                  <span className={`my-assessment-status status-${item.status}`}>
                    {text(getStatusLabel(item.status))}
                  </span>
                </td>
                <td>{item.submittedOn}</td>
                <td>{text(item.result)}</td>
                <td>
                  <Link href={item.href} className="my-assessment-table-action">
                    {item.status === "result-ready"
                      ? text({ th: "View Result", en: "View Result" })
                      : text({ th: "View Submitted", en: "View Submitted" })}
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
