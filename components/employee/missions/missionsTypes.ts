export type LocalizedText = {
  th: string;
  en: string;
};

export type TextFunction = (value: LocalizedText | string) => string;

export type MissionTone = "blue" | "orange" | "green" | "purple" | "red" | "gray";

export type MissionStatus =
  | "not-started"
  | "in-progress"
  | "ready-to-claim"
  | "claimed"
  | "expired";

export type MissionScope = "daily" | "weekly";

export type MissionCategory = "Learning";

export type Mission = {
  id: string;
  scope: MissionScope;
  category: MissionCategory;
  title: LocalizedText;
  description: LocalizedText;
  icon: string;
  points: number;
  current: number;
  target: number;
  progress: number;
  status: MissionStatus;
  actionHref: string;
};

export type MissionHistory = {
  id: string;
  mission: LocalizedText;
  category: MissionCategory;
  completedOn: LocalizedText;
  points: number;
  status: "claimed";
};
