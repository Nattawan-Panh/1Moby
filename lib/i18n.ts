import type { Lang } from "@/lib/session";

/** Small helper: tr(lang)("ไทย", "English") */
export const tr = (lang: Lang) => (th: string, en: string) => (lang === "th" ? th : en);

export function relTime(d: Date, lang: Lang) {
  const diff = Date.now() - d.getTime();
  const m = Math.round(diff / 60000);
  const t = tr(lang);
  if (m < 1) return t("เมื่อสักครู่", "just now");
  if (m < 60) return t(`${m} นาทีที่แล้ว`, `${m} min ago`);
  const h = Math.round(m / 60);
  if (h < 24) return t(`${h} ชั่วโมงที่แล้ว`, `${h}h ago`);
  const days = Math.round(h / 24);
  if (days === 1) return t("เมื่อวาน", "Yesterday");
  if (days < 30) return t(`${days} วันที่แล้ว`, `${days} days ago`);
  return d.toLocaleDateString(lang === "th" ? "th-TH" : "en-GB", { day: "numeric", month: "short", year: "numeric" });
}
