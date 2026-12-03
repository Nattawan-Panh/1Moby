import Link from "next/link";
import type { TextFunction } from "./myIDPTypes";

import { useV1Data } from "@/components/v1/data";
type StrengthsPanelProps = {
  text: TextFunction;
};

export default function StrengthsPanel({ text }: StrengthsPanelProps) {
  const { strengths } = useV1Data<typeof import("./myIDPData")>();
  return (
    <section className="card my-idp-side-card">
      <div className="my-idp-side-card-header">
        <h2>★ {text({ th: "Strengths", en: "Strengths" })}</h2>
      </div>

      <div className="my-idp-strength-list">
        {strengths.map((item) => (
          <div key={item.name.en} className="my-idp-strength-item">
            <span />
            <p>{text(item.name)}</p>
            <b>{item.score}</b>
          </div>
        ))}
      </div>

      <Link className="my-idp-text-link" href="/me/profile">
        {text({ th: "View all strengths", en: "View all strengths" })} →
      </Link>
    </section>
  );
}
