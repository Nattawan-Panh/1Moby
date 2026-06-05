import Link from "next/link";
import { getStatusClass, idpGoals } from "./myIDPData";
import type { TextFunction } from "./myIDPTypes";

type DevelopmentGoalsTableProps = {
  text: TextFunction;
};

export default function DevelopmentGoalsTable({ text }: DevelopmentGoalsTableProps) {
  return (
    <section className="card my-idp-table-card">
      <div className="my-idp-card-header">
        <div>
          <h2>{text({ th: "Development Goals", en: "Development Goals" })}</h2>
          <p>
            {text({
              th: "Track your goals progress and completion.",
              en: "Track your goals progress and completion.",
            })}
          </p>
        </div>
      </div>

      <div className="my-idp-table-wrap">
        <table className="status-table my-idp-goals-table">
          <thead>
            <tr>
              <th>{text({ th: "Goal", en: "Goal" })}</th>
              <th>{text({ th: "Related Gap", en: "Related Gap" })}</th>
              <th>{text({ th: "Activity Type", en: "Activity Type" })}</th>
              <th>{text({ th: "Progress", en: "Progress" })}</th>
              <th>{text({ th: "Status", en: "Status" })}</th>
              <th>{text({ th: "Target Date", en: "Target Date" })}</th>
              <th>{text({ th: "Manager Feedback", en: "Manager Feedback" })}</th>
              <th>{text({ th: "Actions", en: "Actions" })}</th>
            </tr>
          </thead>

          <tbody>
            {idpGoals.map((goal) => (
              <tr key={goal.id}>
                <td>
                  <strong>{text(goal.title)}</strong>
                </td>
                <td>
                  <span className="my-idp-gap-text">
                    {text(goal.relatedGap)}
                    <b>Gap {goal.gapScore}</b>
                  </span>
                </td>
                <td>
                  <span className="my-idp-learning-badge">{text(goal.activityType)}</span>
                </td>
                <td>
                  <div className="my-idp-table-progress">
                    <span>{goal.progress}%</span>
                    <div>
                      <i style={{ width: `${goal.progress}%` }} />
                    </div>
                  </div>
                </td>
                <td>
                  <span className={`my-idp-status ${getStatusClass(goal.status)}`}>
                    {goal.status}
                  </span>
                </td>
                <td>{goal.targetDate}</td>
                <td>{text(goal.managerFeedback)}</td>
                <td>
                  <div className="my-idp-row-actions">
                    <Link href="/employee/idp/update">✎</Link>
                    <Link href="/employee/idp/evidence">⇧</Link>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Link className="my-idp-view-all" href="/employee/idp/detail">
        {text({ th: "View All Goals", en: "View All Goals" })}⌄
      </Link>
    </section>
  );
}
