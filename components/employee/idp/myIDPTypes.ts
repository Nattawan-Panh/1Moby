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
};

export type LearningResource = {
  id: string;
  title: LocalizedText;
  provider: string;
  relatedGap: LocalizedText;
  progress: number;
  status: IDPStatus;
};

export type IDPTimelineItem = {
  id: string;
  date: string;
  title: LocalizedText;
  description: LocalizedText;
  status: IDPStatus;
};
