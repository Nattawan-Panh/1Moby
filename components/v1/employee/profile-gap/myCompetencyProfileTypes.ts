export type LocalizedText = {
  th: string;
  en: string;
};

export type TextFunction = (value: LocalizedText | string) => string;

export type Tone = "blue" | "orange" | "green" | "purple" | "red" | "gray";

export type GapPriority = "High" | "Medium" | "Low" | "No Gap";

export type CompetencyProfileKpi = {
  label: LocalizedText;
  value: string;
  suffix?: string;
  detail: LocalizedText;
  progress: number;
  icon: string;
  tone: Tone;
};

export type CompetencyGapRow = {
  competency: LocalizedText;
  type: LocalizedText;
  expectedLevel: number;
  actualScore: number;
  gapScore: number;
  priority: GapPriority;
  href?: string;
};

export type DevelopmentFocus = {
  title: LocalizedText;
  description: LocalizedText;
  icon: string;
};
