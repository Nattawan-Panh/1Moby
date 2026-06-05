import MissionItem, { type MissionItemData } from "./MissionItem";

type LocalizedText = {
  th: string;
  en: string;
};

type TextFunction = (value: LocalizedText | string) => string;

type WeeklyMissionsListProps = {
  text: TextFunction;
};

const weeklyMissions: MissionItemData[] = [
  {
    id: "weekly-complete-lessons",
    icon: "📚",
    title: {
      th: "เรียนให้ครบ 3 บทเรียนในสัปดาห์นี้",
      en: "Complete 3 lessons this week",
    },
    description: {
      th: "เรียนบทเรียนในระบบ Learning ให้ครบ 3 บทเรียน",
      en: "Complete any 3 lessons this week.",
    },
    type: "Learning",
    points: 150,
    current: 1,
    target: 3,
    progress: 33,
    status: "in-progress",
    actionLabel: {
      th: "ดูความคืบหน้า",
      en: "View Progress",
    },
  },
  {
    id: "weekly-finish-post-test",
    icon: "📋",
    title: {
      th: "ทำ Post-test ให้สำเร็จ 1 ครั้ง",
      en: "Finish 1 post-test",
    },
    description: {
      th: "ทำ Post-test ให้ผ่านด้วยคะแนน 70% ขึ้นไป",
      en: "Complete any post-test with score 70% or higher.",
    },
    type: "Learning",
    points: 100,
    current: 0,
    target: 1,
    progress: 0,
    status: "not-started",
    actionLabel: {
      th: "เริ่ม",
      en: "Start",
    },
  },
];

export default function WeeklyMissionsList({ text }: WeeklyMissionsListProps) {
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
            th: "รีเซ็ตวันอาทิตย์ 05:00",
            en: "Resets Sunday 05:00",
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