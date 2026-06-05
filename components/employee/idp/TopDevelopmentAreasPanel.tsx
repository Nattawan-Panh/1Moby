import Link from "next/link";
import { topDevelopmentAreas } from "./myIDPData";
import type { TextFunction } from "./myIDPTypes";

type TopDevelopmentAreasPanelProps = {
  text: TextFunction;
};

export default function TopDevelopmentAreasPanel({ text }: TopDevelopmentAreasPanelProps) {
  return (
    <section className="card my-idp-side-card">
      <div className="my-idp-side-card-header">
        <h2>⌁ {text({ th: "Top Development Areas", en: "Top Development Areas" })}</h2>
      </div>

      <div className="my-idp-devarea-list">
        {topDevelopmentAreas.map((item) => (
          <div key={item.name.en} className="my-idp-devarea-item">
            <span />
            <p>{text(item.name)}</p>
            <b>Gap {item.gap}</b>
          </div>
        ))}
      </div>

      <Link className="my-idp-text-link" href="/employee/profile-gap">
        {text({ th: "View all development areas", en: "View all development areas" })} →
      </Link>
    </section>
  );
}
