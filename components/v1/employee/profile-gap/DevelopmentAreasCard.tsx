import type { TextFunction } from "./myCompetencyProfileTypes";

import { useV1Data } from "@/components/v1/data";
type DevelopmentAreasCardProps = {
  text: TextFunction;
};

export default function DevelopmentAreasCard({ text }: DevelopmentAreasCardProps) {
  const { developmentAreas } = useV1Data<typeof import("./myCompetencyProfileData")>();
  return (
    <section className="card competency-profile-card competency-list-card competency-development-card">
      <div className="competency-profile-card-header">
        <h2>↗ {text({ th: "Development Areas", en: "Development Areas" })}</h2>
      </div>

      <ul className="competency-profile-arrow-list">
        {developmentAreas.map((item) => (
          <li key={item.en}>
            <span>↗</span>
            {text(item)}
          </li>
        ))}
      </ul>
    </section>
  );
}
