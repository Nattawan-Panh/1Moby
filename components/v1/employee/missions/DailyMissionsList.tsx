import MissionItem, { type MissionItemData } from "./MissionItem";

import { useV1Data, type V1Bag, type V1Any } from "@/components/v1/data";
type LocalizedText = {
  th: string;
  en: string;
};

type TextFunction = (value: LocalizedText | string) => string;

type DailyMissionsListProps = {
  text: TextFunction;
};



export default function DailyMissionsList({ text }: DailyMissionsListProps) {
  const { dailyMissions } = useV1Data<V1Bag>();
  return (
    <section className="missions-section">
      <div className="missions-section-header">
        <div>
          <h2>
            {text({
              th: "ภารกิจประจำวัน",
              en: "Daily Missions",
            })}
          </h2>

          <p>
            {text({
              th: "ทำภารกิจประจำวันให้สำเร็จเพื่อสะสมคะแนน",
              en: "Complete daily missions to earn points.",
            })}
          </p>
        </div>

        <span>
          {text({
            th: "รีเซ็ตเวลา 07:00",
            en: "Resets at 07:00",
          })}
        </span>
      </div>

      <div className="missions-item-list">
        {dailyMissions.map((mission) => (
          <MissionItem key={mission.id} text={text} mission={mission} />
        ))}
      </div>
    </section>
  );
}