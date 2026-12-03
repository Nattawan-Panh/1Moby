"use client";

import { useLanguage } from "@/components/v1/providers";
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
          th: "ภารกิจประจำวันรีเซ็ตเวลา 07:00 และภารกิจประจำสัปดาห์รีเซ็ตทุกวันจันทร์เวลา 07:00 · คะแนนจะเข้าบัญชีอัตโนมัติเมื่อทำภารกิจสำเร็จ",
          en: "Daily missions reset at 07:00 and weekly missions every Monday at 07:00 · points are credited automatically on completion.",
        })}
      </p>
    </div>
  );
}