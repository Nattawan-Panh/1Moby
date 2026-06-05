import Link from "next/link";
import type { TextFunction, Tone } from "./dashboardTypes";

type MyTasksCardProps = {
  text: TextFunction;
};

type TaskItem = {
  title: { th: string; en: string };
  status: { th: string; en: string };
  tone: Tone;
  href: string;
};

const tasks: TaskItem[] = [
  {
    title: { th: "ทำ Self Assessment ให้เสร็จ", en: "Complete Self Assessment" },
    status: { th: "ใกล้ครบกำหนด", en: "Due soon" },
    tone: "orange",
    href: "/employee/my-assessment",
  },
  {
    title: { th: "เรียนคอร์ส Leadership Essentials ต่อ", en: "Continue Course: Leadership Essentials" },
    status: { th: "กำลังเรียน", en: "In progress" },
    tone: "blue",
    href: "/employee/learning",
  },
  {
    title: { th: "อัปเดตหลักฐาน IDP", en: "Update IDP Evidence" },
    status: { th: "รอตรวจ", en: "Pending" },
    tone: "gray",
    href: "/employee/idp",
  },
  {
    title: { th: "ทำภารกิจประจำวัน", en: "Complete Daily Mission" },
    status: { th: "วันนี้", en: "Today" },
    tone: "green",
    href: "/employee/missions",
  },
  {
    title: { th: "ตรวจสอบคำขอแลกรางวัล", en: "Review reward request" },
    status: { th: "รออนุมัติ", en: "Pending" },
    tone: "gray",
    href: "/employee/rewards/history",
  },
];

export default function MyTasksCard({ text }: MyTasksCardProps) {
  return (
    <section className="card employee-card employee-tasks-card">
      <div className="employee-card-header">
        <h2>{text({ th: "งานของฉัน", en: "My Tasks" })}</h2>
      </div>

      <div className="employee-task-list">
        {tasks.map((task) => (
          <Link key={task.title.en} href={task.href} className="employee-task-item">
            <span className="employee-task-dot" />
            <strong>{text(task.title)}</strong>
            <span className={`employee-status employee-tone-${task.tone}`}>
              {text(task.status)}
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
