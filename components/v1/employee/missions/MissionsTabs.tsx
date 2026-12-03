"use client";

import { useState } from "react";
import DailyMissionsList from "./DailyMissionsList";
import WeeklyMissionsList from "./WeeklyMissionsList";
import MissionHistoryTable from "./MissionHistoryTable";
import { useV1Data, type V1Any } from "@/components/v1/data";

type LocalizedText = {
  th: string;
  en: string;
};

type TextFunction = (value: LocalizedText | string) => string;

type MissionsTabsProps = {
  text: TextFunction;
};

type MissionTab = "daily" | "weekly" | "history";


export default function MissionsTabs({ text }: MissionsTabsProps) {
  const { missionTabCounts } = useV1Data<V1Any>();
  const tabs: { id: MissionTab; label: LocalizedText; count: number }[] = [
    { id: "daily", label: { th: "ภารกิจประจำวัน", en: "Daily Missions" }, count: missionTabCounts.daily },
    { id: "weekly", label: { th: "ภารกิจประจำสัปดาห์ / พิเศษ", en: "Weekly & Special" }, count: missionTabCounts.weekly },
    { id: "history", label: { th: "ประวัติภารกิจ", en: "Mission History" }, count: missionTabCounts.history },
  ];
  const [activeTab, setActiveTab] = useState<MissionTab>("daily");

  return (
    <section className="card missions-tabs-card">
      <div className="missions-tabs">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            className={activeTab === tab.id ? "active" : ""}
            onClick={() => setActiveTab(tab.id)}
          >
            {text(tab.label)}
            <b>{tab.count}</b>
          </button>
        ))}
      </div>

      <div className="missions-tab-content">
        {activeTab === "daily" && <DailyMissionsList text={text} />}
        {activeTab === "weekly" && <WeeklyMissionsList text={text} />}
        {activeTab === "history" && <MissionHistoryTable text={text} />}
      </div>
    </section>
  );
}