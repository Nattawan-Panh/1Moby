export type LocalizedText = {
  th: string;
  en: string;
};

export type TextFunction = (value: LocalizedText | string) => string;

export type IDPTab = "goals" | "activities" | "resources" | "timeline";

export type IDPStatus = "In Progress" | "Completed" | "Pending Review" | "Overdue";

export type IDPGoal = {
  id: string;
  title: LocalizedText;
  relatedGap: LocalizedText;
  gapScore: number;
  activityType: LocalizedText;
  progress: number;
  status: IDPStatus;
  targetDate: string;
  managerFeedback: LocalizedText;
  href?: string;
};

export type IDPActivity = {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  relatedGoal: LocalizedText;
  activityType: LocalizedText;
  progress: number;
  status: IDPStatus;
  targetDate: string;
  evidenceStatus: LocalizedText;
  href?: string;
};

export type LearningResource = {
  id: string;
  title: LocalizedText;
  provider: string;
  relatedGap: LocalizedText;
  progress: number;
  status: IDPStatus;
  href?: string;
};

export type IDPTimelineItem = {
  id: string;
  date: string;
  title: LocalizedText;
  description: LocalizedText;
  status: IDPStatus;
};
