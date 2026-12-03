import Link from "next/link";
import type { TextFunction } from "./myIDPTypes";

import { useV1Data } from "@/components/v1/data";
type TopDevelopmentAreasPanelProps = {
  text: TextFunction;
};

export default function TopDevelopmentAreasPanel({ text }: TopDevelopmentAreasPanelProps) {
  const { topDevelopmentAreas } = useV1Data<typeof import("./myIDPData")>();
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

      <Link className="my-idp-text-link" href="/me/profile">
        {text({ th: "View all development areas", en: "View all development areas" })} →
      </Link>
    </section>
  );
}
