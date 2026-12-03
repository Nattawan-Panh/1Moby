import MissionItem, { type MissionItemData } from "./MissionItem";

import { useV1Data, type V1Bag, type V1Any } from "@/components/v1/data";
type LocalizedText = {
  th: string;
  en: string;
};

type TextFunction = (value: LocalizedText | string) => string;

type WeeklyMissionsListProps = {
  text: TextFunction;
};



export default function WeeklyMissionsList({ text }: WeeklyMissionsListProps) {
  const { weeklyMissions } = useV1Data<V1Bag>();
  return (
    <section className="missions-section">
      <div className="missions-section-header">
        <div>
          <h2>
            {text({
              th: "ภารกิจประจำสัปดาห์",
              en: "Weekly Missions",
            })}
          </h2>

          <p>
            {text({
              th: "ทำภารกิจประจำสัปดาห์ให้สำเร็จเพื่อรับคะแนนเพิ่ม",
              en: "Complete weekly missions to earn extra points.",
            })}
          </p>
        </div>

        <span>
          {text({
            th: "รีเซ็ตทุกวันจันทร์ 07:00",
            en: "Resets Monday 07:00",
          })}
        </span>
      </div>

      <div className="missions-item-list">
        {weeklyMissions.map((mission) => (
          <MissionItem key={mission.id} text={text} mission={mission} />
        ))}
      </div>
    </section>
  );
}