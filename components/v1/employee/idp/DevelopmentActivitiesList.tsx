import Link from "next/link";
import { getStatusClass } from "./myIDPData";
import type { TextFunction } from "./myIDPTypes";

import { useV1Data } from "@/components/v1/data";
type DevelopmentActivitiesListProps = {
  text: TextFunction;
};

export default function DevelopmentActivitiesList({ text }: DevelopmentActivitiesListProps) {
  const { idpActivities } = useV1Data<typeof import("./myIDPData")>();
  return (
    <section className="card my-idp-activities-card">
      <div className="my-idp-card-header">
        <div>
          <h2>{text({ th: "Development Activities", en: "Development Activities" })}</h2>
          <p>
            {text({
              th: "All development activities are currently learning-based activities.",
              en: "All development activities are currently learning-based activities.",
            })}
          </p>
        </div>
      </div>

      <div className="my-idp-activity-list">
        {idpActivities.map((activity) => (
          <article key={activity.id} className="my-idp-activity-item">
            <div className="my-idp-activity-icon">📘</div>

            <div>
              <h3>{text(activity.title)}</h3>
              <p>{text(activity.description)}</p>

              <div className="my-idp-activity-meta">
                <span>{text({ th: "Related Goal", en: "Related Goal" })}: {text(activity.relatedGoal)}</span>
                <span>{text({ th: "Target", en: "Target" })}: {activity.targetDate}</span>
                <span>{text({ th: "Evidence", en: "Evidence" })}: {text(activity.evidenceStatus)}</span>
              </div>
            </div>

            <div className="my-idp-activity-side">
              <span className="my-idp-learning-badge">{text(activity.activityType)}</span>
              <b>{activity.progress}%</b>
              <div className="my-idp-progress-line">
                <i style={{ width: `${activity.progress}%` }} />
              </div>
              <span className={`my-idp-status ${getStatusClass(activity.status)}`}>
                {activity.status}
              </span>
              <Link className="my-idp-outline-button" href={activity.href ?? "/me/idp"}>
                {text({ th: "Update", en: "Update" })}
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
