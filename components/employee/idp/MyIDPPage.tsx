"use client";

import { useState } from "react";
import { useLanguage } from "@/providers/LanguageProvider";
import ActiveIDPOverviewCard from "./ActiveIDPOverviewCard";
import DevelopmentActivitiesList from "./DevelopmentActivitiesList";
import DevelopmentGoalsTable from "./DevelopmentGoalsTable";
import IDPActionBar from "./IDPActionBar";
import IDPKpiCards from "./IDPKpiCards";
import IDPTabs from "./IDPTabs";
import IDPTimelineCard from "./IDPTimelineCard";
import LearningResourcesCard from "./LearningResourcesCard";
import RecommendedFocusPanel from "./RecommendedFocusPanel";
import StrengthsPanel from "./StrengthsPanel";
import TopDevelopmentAreasPanel from "./TopDevelopmentAreasPanel";
import type { IDPTab } from "./myIDPTypes";

export default function MyIDPPage() {
  const { text } = useLanguage();
  const [activeTab, setActiveTab] = useState<IDPTab>("goals");

  return (
    <div className="my-idp-page">
      <IDPKpiCards text={text} />

      <div className="my-idp-layout">
        <main className="my-idp-main">
          <ActiveIDPOverviewCard text={text} />

          <IDPTabs activeTab={activeTab} onChange={setActiveTab} text={text} />

          {activeTab === "goals" ? <DevelopmentGoalsTable text={text} /> : null}
          {activeTab === "activities" ? <DevelopmentActivitiesList text={text} /> : null}
          {activeTab === "resources" ? <LearningResourcesCard text={text} /> : null}
          {activeTab === "timeline" ? <IDPTimelineCard text={text} /> : null}

          <IDPActionBar text={text} />

          <p className="my-idp-footer-note">
            {text({
              th: "All dates are shown in your local time zone.",
              en: "All dates are shown in your local time zone.",
            })}
          </p>
        </main>

        <aside className="my-idp-side">
          <StrengthsPanel text={text} />
          <TopDevelopmentAreasPanel text={text} />
          <RecommendedFocusPanel text={text} />
        </aside>
      </div>
    </div>
  );
}
