import Link from "next/link";
type LocalizedText = {
  th: string;
  en: string;
};

type TextFunction = (value: LocalizedText | string) => string;

export type MissionStatus =
  | "not-started"
  | "in-progress"
  | "ready-to-claim"
  | "claimed"
  | "expired";

export type MissionItemData = {
  id: string;
  icon: string;
  title: LocalizedText;
  description: LocalizedText;
  type: string;
  points: number;
  current: number;
  target: number;
  progress: number;
  status: MissionStatus;
  actionLabel: LocalizedText;
  href?: string;
};

type MissionItemProps = {
  text: TextFunction;
  mission: MissionItemData;
};

const statusLabel: Record<MissionStatus, LocalizedText> = {
  "not-started": {
    th: "ยังไม่เริ่ม",
    en: "Not Started",
  },
  "in-progress": {
    th: "กำลังทำ",
    en: "In Progress",
  },
  "ready-to-claim": {
    th: "พร้อมรับคะแนน",
    en: "Ready to Claim",
  },
  claimed: {
    th: "รับแล้ว",
    en: "Claimed",
  },
  expired: {
    th: "หมดเวลา",
    en: "Expired",
  },
};

export default function MissionItem({ text, mission }: MissionItemProps) {
  return (
    <article className="missions-item">
      <div className="missions-item-icon">{mission.icon}</div>

      <div>
        <div className="missions-item-title-row">
          <div>
            <h3>{text(mission.title)}</h3>
            <p>{text(mission.description)}</p>
          </div>

          <strong>+{mission.points} pts</strong>
        </div>

        <div className="missions-item-meta">
          <span className="missions-learning-badge">{mission.type}</span>
          <span>
            {mission.current} / {mission.target}
          </span>
        </div>
      </div>

      <div className="missions-item-progress">
        <div className="missions-progress-line">
          <i style={{ width: `${mission.progress}%` }} />
        </div>
      </div>

      <span className={`missions-status status-${mission.status}`}>
        {text(statusLabel[mission.status])}
      </span>

      {mission.href && mission.status !== "claimed" ? (
        <Link className="missions-action-button" href={mission.href}>
          {text(mission.actionLabel)}
        </Link>
      ) : (
        <button className="missions-action-button" type="button" disabled>
          {text(mission.actionLabel)}
        </button>
      )}
    </article>
  );
}