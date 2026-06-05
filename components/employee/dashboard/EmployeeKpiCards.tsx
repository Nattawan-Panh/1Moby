import EmployeeKpiCard from "./EmployeeKpiCard";
import type { TextFunction, Tone } from "./dashboardTypes";

type EmployeeKpiCardsProps = {
  text: TextFunction;
};

type KpiItem = {
  title: { th: string; en: string };
  value: string;
  detail: { th: string; en: string };
  progress: number;
  progressLabel: string;
  icon: string;
  tone: Tone;
  href: string;
  action: { th: string; en: string };
};

const kpiItems: KpiItem[] = [
  {
    title: { th: "สถานะการประเมิน", en: "Assessment Status" },
    value: "In Progress",
    detail: { th: "เหลือเวลา Self-assessment อีก 5 วัน", en: "Self-assessment due in 5 days" },
    progress: 65,
    progressLabel: "65%",
    icon: "📋",
    tone: "orange",
    href: "/employee/my-assessment",
    action: { th: "ทำแบบประเมินต่อ", en: "Continue Assessment" },
  },
  {
    title: { th: "คะแนนสมรรถนะ", en: "Competency Score" },
    value: "3.00 / 4.00",
    detail: { th: "คะแนนเฉลี่ยปัจจุบัน", en: "Current average score" },
    progress: 75,
    progressLabel: "3.00",
    icon: "↗",
    tone: "blue",
    href: "/employee/profile-gap",
    action: { th: "ดูโปรไฟล์", en: "View Profile" },
  },
  {
    title: { th: "ความคืบหน้า IDP", en: "IDP Progress" },
    value: "58%",
    detail: { th: "สำเร็จแล้ว 4 จาก 7 กิจกรรม", en: "4 of 7 activities completed" },
    progress: 58,
    progressLabel: "58%",
    icon: "🗺️",
    tone: "blue",
    href: "/employee/idp",
    action: { th: "ดู IDP", en: "View IDP" },
  },
  {
    title: { th: "ความคืบหน้าการเรียน", en: "Learning Progress" },
    value: "72%",
    detail: { th: "มี 3 คอร์สที่ได้รับมอบหมาย", en: "3 assigned courses active" },
    progress: 72,
    progressLabel: "72%",
    icon: "📘",
    tone: "yellow",
    href: "/employee/learning",
    action: { th: "ไปที่การเรียนรู้", en: "Go to Learning" },
  },
];

export default function EmployeeKpiCards({ text }: EmployeeKpiCardsProps) {
  return (
    <section className="employee-kpi-grid">
      {kpiItems.map((item) => (
        <EmployeeKpiCard
          key={item.title.en}
          title={text(item.title)}
          value={item.value}
          detail={text(item.detail)}
          progress={item.progress}
          progressLabel={item.progressLabel}
          icon={item.icon}
          tone={item.tone}
          href={item.href}
          action={text(item.action)}
        />
      ))}
    </section>
  );
}
