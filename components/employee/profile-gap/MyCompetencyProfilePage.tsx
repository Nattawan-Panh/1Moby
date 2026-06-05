"use client";

import { useLanguage } from "@/providers/LanguageProvider";
import CompetencyProfileKpiCards from "./CompetencyProfileKpiCards";
import CompetencyRadarCard from "./CompetencyRadarCard";
import GapAnalysisTable from "./GapAnalysisTable";
import StrengthsCard from "./StrengthsCard";
import DevelopmentAreasCard from "./DevelopmentAreasCard";
import GapSummaryCard from "./GapSummaryCard";
import RecommendedDevelopmentFocusCard from "./RecommendedDevelopmentFocusCard";
import ProfileActionBar from "./ProfileActionBar";

export default function MyCompetencyProfilePage() {
  const { text } = useLanguage();

  return (
    <div className="my-competency-profile-page">
      <CompetencyProfileKpiCards text={text} />

      <section className="competency-profile-main-grid">
        <CompetencyRadarCard text={text} />
        <GapAnalysisTable text={text} />
      </section>

      <section className="competency-profile-insight-grid">
        <StrengthsCard text={text} />
        <DevelopmentAreasCard text={text} />
        <GapSummaryCard text={text} />
        <RecommendedDevelopmentFocusCard text={text} />
      </section>

      <ProfileActionBar text={text} />
    </div>
  );
}
