import Link from "next/link";
import type { TextFunction, Tone } from "./dashboardTypes";

import { useV1Data, type V1Bag, type V1Any } from "@/components/v1/data";
type MyTasksCardProps = {
  text: TextFunction;
};

type TaskItem = {
  title: { th: string; en: string };
  status: { th: string; en: string };
  tone: Tone;
  href: string;
};



export default function MyTasksCard({ text }: MyTasksCardProps) {
  const { tasks } = useV1Data<V1Bag>();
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
