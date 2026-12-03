import Link from "next/link";
import { getStatusClass } from "./myIDPData";
import type { TextFunction } from "./myIDPTypes";

import { useV1Data } from "@/components/v1/data";
type DevelopmentGoalsTableProps = {
  text: TextFunction;
};

export default function DevelopmentGoalsTable({ text }: DevelopmentGoalsTableProps) {
  const { idpGoals } = useV1Data<typeof import("./myIDPData")>();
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
                  <Link href={goal.href ?? "/me/idp"} style={{ color: "inherit" }}><strong>{text(goal.title)}</strong></Link>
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
                    <Link href={goal.href ?? "/me/idp"} title="Update">✎</Link>
                    <Link href={`${goal.href ?? "/me/idp"}#evidence`} title="Evidence">⇧</Link>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
