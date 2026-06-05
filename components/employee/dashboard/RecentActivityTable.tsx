import type { TextFunction } from "./dashboardTypes";

type RecentActivityTableProps = {
  text: TextFunction;
};

const activities = [
  {
    activity: { th: "ส่งคำตอบ In-lesson Quiz", en: "Submitted lesson quiz" },
    module: "Learning",
    date: { th: "วันนี้", en: "Today" },
    status: { th: "Completed", en: "Completed" },
    tone: "green",
  },
  {
    activity: { th: "อัปเดตความคืบหน้า IDP", en: "Updated IDP progress" },
    module: "IDP",
    date: { th: "เมื่อวาน", en: "Yesterday" },
    status: { th: "Pending Review", en: "Pending Review" },
    tone: "yellow",
  },
  {
    activity: { th: "ได้รับ Badge “Fast Learner”", en: "Earned badge “Fast Learner”" },
    module: "Badge",
    date: { th: "2 วันที่แล้ว", en: "2 days ago" },
    status: { th: "Completed", en: "Completed" },
    tone: "green",
  },
];

export default function RecentActivityTable({ text }: RecentActivityTableProps) {
  return (
    <section className="card employee-card">
      <div className="employee-card-header">
        <h2>{text({ th: "กิจกรรมล่าสุด", en: "Recent Activity" })}</h2>
      </div>

      <div className="employee-table-wrap">
        <table className="status-table employee-activity-table">
          <thead>
            <tr>
              <th>{text({ th: "กิจกรรม", en: "Activity" })}</th>
              <th>{text({ th: "โมดูล", en: "Module" })}</th>
              <th>{text({ th: "วันที่", en: "Date" })}</th>
              <th>{text({ th: "สถานะ", en: "Status" })}</th>
            </tr>
          </thead>

          <tbody>
            {activities.map((item) => (
              <tr key={item.activity.en}>
                <td>{text(item.activity)}</td>
                <td>
                  <span className="badge">{item.module}</span>
                </td>
                <td>{text(item.date)}</td>
                <td>
                  <span className={`employee-status employee-tone-${item.tone}`}>
                    {text(item.status)}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
