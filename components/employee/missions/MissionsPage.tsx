"use client";

import { useLanguage } from "@/providers/LanguageProvider";
import MissionsKpiCards from "./MissionsKpiCards";
import MissionProgressRewardsCard from "./MissionProgressRewardsCard";
import MissionsTabs from "./MissionsTabs";
import MissionSummaryPanel from "./MissionSummaryPanel";
import MissionRewardsPanel from "./MissionRewardsPanel";
import StreakMotivationPanel from "./StreakMotivationPanel";

export default function MissionsPage() {
  const { text } = useLanguage();

  return (
    <div className="missions-page">
      <MissionsKpiCards text={text} />

      <div className="missions-layout">
        <main className="missions-main">
          <MissionProgressRewardsCard text={text} />
          <MissionsTabs text={text} />
        </main>

        <aside className="missions-side">
          <MissionSummaryPanel text={text} />
          <MissionRewardsPanel text={text} />
          <StreakMotivationPanel text={text} />
        </aside>
      </div>

      <p className="missions-footer-note">
        {text({
          th: "ภารกิจประจำวันรีเซ็ตเวลา 05:00 และภารกิจประจำสัปดาห์รีเซ็ตทุกวันอาทิตย์เวลา 05:00",
          en: "Daily missions reset at 05:00 and weekly missions reset every Sunday at 05:00.",
        })}
      </p>
    </div>
  );
}