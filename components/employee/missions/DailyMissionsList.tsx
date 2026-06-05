import MissionItem, { type MissionItemData } from "./MissionItem";

type LocalizedText = {
  th: string;
  en: string;
};

type TextFunction = (value: LocalizedText | string) => string;

type DailyMissionsListProps = {
  text: TextFunction;
};

const dailyMissions: MissionItemData[] = [
  {
    id: "daily-complete-lesson",
    icon: "📘",
    title: {
      th: "เรียนให้ครบ 1 บทเรียน",
      en: "Complete 1 lesson",
    },
    description: {
      th: "เรียนบทเรียนใดก็ได้ในระบบ Learning",
      en: "Complete any lesson in the learning platform.",
    },
    type: "Learning",
    points: 50,
    current: 1,
    target: 1,
    progress: 100,
    status: "ready-to-claim",
    actionLabel: {
      th: "รับคะแนน",
      en: "Claim Point",
    },
  },
  {
    id: "daily-pass-quiz",
    icon: "📝",
    title: {
      th: "ผ่าน Quiz 1 ครั้ง",
      en: "Pass 1 quiz",
    },
    description: {
      th: "ทำ Quiz ให้ผ่านด้วยคะแนน 70% ขึ้นไป",
      en: "Pass any quiz with score 70% or higher.",
    },
    type: "Learning",
    points: 50,
    current: 0,
    target: 1,
    progress: 0,
    status: "in-progress",
    actionLabel: {
      th: "ไปทำเลย",
      en: "Go Now",
    },
  },
  {
    id: "daily-update-idp",
    icon: "📈",
    title: {
      th: "อัปเดตความคืบหน้า IDP",
      en: "Update IDP progress",
    },
    description: {
      th: "อัปเดตความคืบหน้าอย่างน้อย 1 เป้าหมายใน IDP",
      en: "Update at least one goal in your IDP.",
    },
    type: "Learning",
    points: 25,
    current: 1,
    target: 1,
    progress: 100,
    status: "ready-to-claim",
    actionLabel: {
      th: "รับคะแนน",
      en: "Claim Point",
    },
  },
];

export default function DailyMissionsList({ text }: DailyMissionsListProps) {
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
            th: "รีเซ็ตเวลา 05:00",
            en: "Resets at 05:00",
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