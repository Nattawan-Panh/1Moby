"use client";

import { useLanguage } from "@/providers/LanguageProvider";
import EmployeeKpiCards from "./EmployeeKpiCards";
import CompetencyOverviewCard from "./CompetencyOverviewCard";
import MyTasksCard from "./MyTasksCard";
import GapSummaryCard from "./GapSummaryCard";
import RecommendedCoursesCard from "./RecommendedCoursesCard";
import LearningIdpProgressCard from "./LearningIdpProgressCard";
import RecentActivityTable from "./RecentActivityTable";
import PointsSummaryCard from "./PointsSummaryCard";
import DailyMissionsCard from "./DailyMissionsCard";
import RewardsShortcutCard from "./RewardsShortcutCard";

export default function EmployeeDashboardPage() {
  const { text } = useLanguage();

  return (
    <div className="employee-dashboard-page">
      <EmployeeKpiCards text={text} />

      <div className="employee-dashboard-layout">
        <main className="employee-dashboard-main">
          <section className="employee-dashboard-main-grid">
            <CompetencyOverviewCard text={text} />
            <MyTasksCard text={text} />
          </section>

          <section className="employee-dashboard-insight-grid">
            <GapSummaryCard text={text} />
            <RecommendedCoursesCard text={text} />
          </section>

          <LearningIdpProgressCard text={text} />

          <RecentActivityTable text={text} />
        </main>

        <aside className="employee-dashboard-side">
          <PointsSummaryCard text={text} />
          <DailyMissionsCard text={text} />
          <RewardsShortcutCard text={text} />
        </aside>
      </div>
    </div>
  );
}