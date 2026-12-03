import { getStatusClass } from "./myIDPData";
import type { TextFunction } from "./myIDPTypes";

import { useV1Data } from "@/components/v1/data";
type IDPTimelineCardProps = {
  text: TextFunction;
};

export default function IDPTimelineCard({ text }: IDPTimelineCardProps) {
  const { idpTimeline } = useV1Data<typeof import("./myIDPData")>();
  return (
    <section className="card my-idp-timeline-card">
      <div className="my-idp-card-header">
        <div>
          <h2>{text({ th: "Timeline", en: "Timeline" })}</h2>
          <p>
            {text({
              th: "Timeline of IDP progress, updates, and manager review.",
              en: "Timeline of IDP progress, updates, and manager review.",
            })}
          </p>
        </div>
      </div>

      <div className="my-idp-timeline-list">
        {idpTimeline.map((item) => (
          <article key={item.id} className="my-idp-timeline-item">
            <div className="my-idp-timeline-dot" />
            <div>
              <span>{item.date}</span>
              <h3>{text(item.title)}</h3>
              <p>{text(item.description)}</p>
            </div>
            <span className={`my-idp-status ${getStatusClass(item.status)}`}>
              {item.status}
            </span>
          </article>
        ))}
      </div>
    </section>
  );
}
