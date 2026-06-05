export type LocalizedText = {
  th: string;
  en: string;
};

export type TextFunction = (value: LocalizedText | string) => string;

export type AssessmentStatus =
  | "pending"
  | "in-progress"
  | "submitted"
  | "result-ready"
  | "overdue";

export type AssessmentTab = "pending" | "completed" | "history";

export type AssessmentTone = "blue" | "orange" | "green" | "purple" | "red" | "gray";

export type AssessmentItem = {
  id: string;
  categoryTitle: LocalizedText;
  categoryDescription: LocalizedText;
  icon: string;
  iconTone: AssessmentTone;
  title: LocalizedText;
  description: LocalizedText;
  competencyCount: number;
  competencies: LocalizedText[];
  dueDate: string;
  status: AssessmentStatus;
  href: string;
};

export type CompletedAssessmentItem = {
  id: string;
  title: LocalizedText;
  type: string;
  submittedOn: string;
  status: AssessmentStatus;
  result: LocalizedText;
  href: string;
};

export type AssessmentHistoryItem = {
  id: string;
  cycle: string;
  period: string;
  type: string;
  status: AssessmentStatus;
  submittedOn: string;
  result: LocalizedText;
  href: string;
};
