import type { TextFunction } from "./myCompetencyProfileTypes";

import { useV1Data } from "@/components/v1/data";
type StrengthsCardProps = {
  text: TextFunction;
};

export default function StrengthsCard({ text }: StrengthsCardProps) {
  const { strengths } = useV1Data<typeof import("./myCompetencyProfileData")>();
  return (
    <section className="card competency-profile-card competency-list-card competency-strengths-card">
      <div className="competency-profile-card-header">
        <h2>★ {text({ th: "Strengths", en: "Strengths" })}</h2>
      </div>

      <ul className="competency-profile-check-list">
        {strengths.map((item) => (
          <li key={item.en}>
            <span>✓</span>
            {text(item)}
          </li>
        ))}
      </ul>
    </section>
  );
}
