import Link from "next/link";
import type { AssessmentItem, AssessmentStatus, TextFunction } from "./myAssessmentTypes";

type AssessmentItemCardProps = {
  text: TextFunction;
  item: AssessmentItem;
};

function getStatusLabel(status: AssessmentStatus) {
  const labels: Record<AssessmentStatus, { th: string; en: string }> = {
    pending: {
      th: "Pending",
      en: "Pending",
    },
    "in-progress": {
      th: "In Progress",
      en: "In Progress",
    },
    submitted: {
      th: "Submitted",
      en: "Submitted",
    },
    "result-ready": {
      th: "Result Ready",
      en: "Result Ready",
    },
    overdue: {
      th: "Overdue",
      en: "Overdue",
    },
  };

  return labels[status];
}

function getActionLabel(status: AssessmentStatus) {
  const labels: Record<AssessmentStatus, { th: string; en: string }> = {
    pending: {
      th: "Get Started",
      en: "Get Started",
    },
    "in-progress": {
      th: "Continue Draft",
      en: "Continue Draft",
    },
    submitted: {
      th: "View Submitted",
      en: "View Submitted",
    },
    "result-ready": {
      th: "View Result",
      en: "View Result",
    },
    overdue: {
      th: "View Detail",
      en: "View Detail",
    },
  };

  return labels[status];
}

export default function AssessmentItemCard({ text, item }: AssessmentItemCardProps) {
  const statusLabel = getStatusLabel(item.status);
  const actionLabel = getActionLabel(item.status);

  return (
    <article className="my-assessment-item-card">
      <div className={`my-assessment-item-icon tone-${item.iconTone}`}>
        {item.icon}
      </div>

      <div className="my-assessment-item-main">
        <h3>{text(item.title)}</h3>
        <p>{text(item.description)}</p>

        <div className="my-assessment-tags">
          {item.competencies.length > 0 ? (
            item.competencies.map((competency) => (
              <span key={text(competency)}>{text(competency)}</span>
            ))
          ) : (
            <span>
              {item.competencyCount}{" "}
              {text({
                th: "competencies",
                en: "competencies",
              })}
            </span>
          )}
        </div>
      </div>

      <div className="my-assessment-item-side">
        <p>
          {text({ th: "Due Date", en: "Due Date" })}
          <strong>{item.dueDate}</strong>
        </p>

        <span className={`my-assessment-status status-${item.status}`}>
          {text(statusLabel)}
        </span>

        <Link href={item.href} className="my-assessment-action-button">
          {text(actionLabel)} <span>›</span>
        </Link>
      </div>
    </article>
  );
}
