import { strengths } from "./myCompetencyProfileData";
import type { TextFunction } from "./myCompetencyProfileTypes";

type StrengthsCardProps = {
  text: TextFunction;
};

export default function StrengthsCard({ text }: StrengthsCardProps) {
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
