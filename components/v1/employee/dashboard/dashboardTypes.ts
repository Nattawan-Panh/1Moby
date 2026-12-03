export type LocalizedText = {
  th: string;
  en: string;
};

export type TextFunction = (value: LocalizedText | string) => string;

export type Tone = "blue" | "orange" | "yellow" | "green" | "gray";
