import Link from "next/link";
import { activeIDP } from "./myIDPData";
import type { TextFunction } from "./myIDPTypes";

type ActiveIDPOverviewCardProps = {
  text: TextFunction;
};

export default function ActiveIDPOverviewCard({ text }: ActiveIDPOverviewCardProps) {
  return (
    <section className="card my-idp-overview-card">
      <div className="my-idp-overview-visual">
        <span>🚀</span>
      </div>

      <div className="my-idp-overview-content">
        <span className="my-idp-eyebrow">
          {text({ th: "Active IDP Overview", en: "Active IDP Overview" })}
        </span>

        <div className="my-idp-title-row">
          <h2>{text(activeIDP.title)}</h2>
          <span className="my-idp-recommended-badge">{text(activeIDP.badge)}</span>
        </div>

        <dl>
          <div>
            <dt>{text({ th: "IDP Period", en: "IDP Period" })}</dt>
            <dd>{text(activeIDP.period)}</dd>
          </div>

          <div>
            <dt>{text({ th: "IDP Owner", en: "IDP Owner" })}</dt>
            <dd>{activeIDP.owner}</dd>
          </div>

          <div>
            <dt>{text({ th: "Related to", en: "Related to" })}</dt>
            <dd>{text(activeIDP.relatedTo)}</dd>
          </div>
        </dl>
      </div>

      <div className="my-idp-overview-about">
        <h3>{text({ th: "About This IDP", en: "About This IDP" })}</h3>
        <p>{text(activeIDP.about)}</p>

        <Link className="my-idp-primary-button" href="/employee/idp/detail">
          {text({ th: "ดูแผน IDP", en: "View IDP Plan" })} →
        </Link>
      </div>
    </section>
  );
}
