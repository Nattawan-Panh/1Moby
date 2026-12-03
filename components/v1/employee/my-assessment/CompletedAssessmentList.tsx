import Link from "next/link";
import type { CompletedAssessmentItem, TextFunction } from "./myAssessmentTypes";

import { useV1Data } from "@/components/v1/data";
type CompletedAssessmentListProps = {
  text: TextFunction;
};

function getStatusLabel(status: CompletedAssessmentItem["status"]) {
  const labels: Record<CompletedAssessmentItem["status"], { th: string; en: string }> = {
    pending: { th: "Pending", en: "Pending" },
    "in-progress": { th: "In Progress", en: "In Progress" },
    submitted: { th: "Submitted", en: "Submitted" },
    "result-ready": { th: "Result Ready", en: "Result Ready" },
    overdue: { th: "Overdue", en: "Overdue" },
  };

  return labels[status];
}

export default function CompletedAssessmentList({ text }: CompletedAssessmentListProps) {
  const { completedAssessments } = useV1Data<typeof import("./myAssessmentData")>();
  return (
    <section className="card my-assessment-completed-card">
      <div className="my-assessment-card-header">
        <h2>{text({ th: "Completed Assessment", en: "Completed Assessment" })}</h2>
        <p>
          {text({
            th: "แบบประเมินในรอบปัจจุบันที่ส่งแล้ว",
            en: "Assessments submitted in the current cycle.",
          })}
        </p>
      </div>

      <div className="my-assessment-completed-list">
        {completedAssessments.map((item) => (
          <article key={item.id} className="my-assessment-completed-item">
            <div>
              <h3>{text(item.title)}</h3>
              <p>{item.type}</p>
            </div>

            <div>
              <span>{text({ th: "Submitted On", en: "Submitted On" })}</span>
              <strong>{item.submittedOn}</strong>
            </div>

            <span className={`my-assessment-status status-${item.status}`}>
              {text(getStatusLabel(item.status))}
            </span>

            <div>
              <span>{text({ th: "Result", en: "Result" })}</span>
              <strong>{text(item.result)}</strong>
            </div>

            <Link href={item.href} className="my-assessment-outline-button">
              {item.status === "result-ready"
                ? text({ th: "View Result", en: "View Result" })
                : text({ th: "View Submitted", en: "View Submitted" })}
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}
