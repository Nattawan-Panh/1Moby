"use client";

import { useMemo, useState } from "react";
import { useLanguage } from "@/components/v1/providers";
import AssessmentTabs from "./AssessmentTabs";
import CurrentCycleCard from "./CurrentCycleCard";
import AssessmentSection from "./AssessmentSection";
import AssessmentCycleAside from "./AssessmentCycleAside";
import StatusGuideCard from "./StatusGuideCard";
import CompletedAssessmentList from "./CompletedAssessmentList";
import AssessmentHistoryTable from "./AssessmentHistoryTable";
import AboutAssessmentCard from "./AboutAssessmentCard";
import type { AssessmentTab } from "./myAssessmentTypes";

import { useV1Data } from "@/components/v1/data";
export default function MyAssessmentPage() {
  const { assessmentHistory, completedAssessments, pendingAssessments } = useV1Data<typeof import("./myAssessmentData")>();
  const { text } = useLanguage();
  const [activeTab, setActiveTab] = useState<AssessmentTab>("pending");

  const counts = useMemo(
    () => ({
      pending: pendingAssessments.length,
      completed: completedAssessments.length,
      history: assessmentHistory.length,
    }),
    []
  );

  return (
    <div className="my-assessment-page">
      <AssessmentTabs
        text={text}
        activeTab={activeTab}
        onChange={setActiveTab}
        counts={counts}
      />

      {activeTab === "pending" ? (
        <div className="my-assessment-layout">
          <main className="my-assessment-main">
            <CurrentCycleCard text={text} />

            <div className="my-assessment-pending-list">
              {pendingAssessments.map((assessment) => (
                <AssessmentSection
                  key={assessment.id}
                  text={text}
                  item={assessment}
                />
              ))}
            </div>

            <AboutAssessmentCard text={text} />

            <p className="my-assessment-footer-note">
              {text({
                th: "All times are shown in your local time zone.",
                en: "All times are shown in your local time zone.",
              })}
            </p>
          </main>

          <aside className="my-assessment-side">
            <AssessmentCycleAside text={text} />
            <StatusGuideCard text={text} />
          </aside>
        </div>
      ) : null}

      {activeTab === "completed" ? (
        <CompletedAssessmentList text={text} />
      ) : null}

      {activeTab === "history" ? (
        <AssessmentHistoryTable text={text} />
      ) : null}
    </div>
  );
}
