import type { TextFunction } from "./myCompetencyProfileTypes";

import { useV1Data } from "@/components/v1/data";
type RecommendedDevelopmentFocusCardProps = {
  text: TextFunction;
};

export default function RecommendedDevelopmentFocusCard({ text }: RecommendedDevelopmentFocusCardProps) {
  const { recommendedDevelopmentFocus } = useV1Data<typeof import("./myCompetencyProfileData")>();
  return (
    <section className="card competency-profile-card competency-focus-card">
      <div className="competency-profile-card-header">
        <h2>✅ {text({ th: "Recommended Development Focus", en: "Recommended Development Focus" })}</h2>
      </div>

      <div className="competency-focus-list">
        {recommendedDevelopmentFocus.map((item) => (
          <div key={item.title.en} className="competency-focus-item">
            <span>{item.icon}</span>
            <div>
              <strong>{text(item.title)}</strong>
              <p>{text(item.description)}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
