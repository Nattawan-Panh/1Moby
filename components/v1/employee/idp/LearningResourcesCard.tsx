import Link from "next/link";
import { getStatusClass } from "./myIDPData";
import type { TextFunction } from "./myIDPTypes";

import { useV1Data } from "@/components/v1/data";
type LearningResourcesCardProps = {
  text: TextFunction;
};

export default function LearningResourcesCard({ text }: LearningResourcesCardProps) {
  const { learningResources } = useV1Data<typeof import("./myIDPData")>();
  return (
    <section className="card my-idp-resources-card">
      <div className="my-idp-card-header">
        <div>
          <h2>{text({ th: "Learning Resources", en: "Learning Resources" })}</h2>
          <p>
            {text({
              th: "Recommended learning courses from your development gaps.",
              en: "Recommended learning courses from your development gaps.",
            })}
          </p>
        </div>

        <Link className="my-idp-outline-button" href="/me/learning?tab=recommended">
          {text({ th: "View Recommended Course", en: "View Recommended Course" })}
        </Link>
      </div>

      <div className="my-idp-resource-grid">
        {learningResources.map((resource) => (
          <article key={resource.id} className="my-idp-resource-card">
            <div className="my-idp-resource-icon">📘</div>

            <h3><Link href={resource.href ?? "/me/learning"} style={{ color: "inherit" }}>{text(resource.title)}</Link></h3>
            <p>{resource.provider}</p>
            <span>{text({ th: "Related Gap", en: "Related Gap" })}: {text(resource.relatedGap)}</span>

            <div className="my-idp-resource-progress">
              <div>
                <span>{resource.progress}%</span>
                <span className={`my-idp-status ${getStatusClass(resource.status)}`}>
                  {resource.status}
                </span>
              </div>

              <div className="my-idp-progress-line">
                <i style={{ width: `${resource.progress}%` }} />
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
