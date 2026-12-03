import type { TextFunction } from "./dashboardTypes";

import { useV1Data, type V1Bag, type V1Any } from "@/components/v1/data";
type RecentActivityTableProps = {
  text: TextFunction;
};



export default function RecentActivityTable({ text }: RecentActivityTableProps) {
  const { activities } = useV1Data<V1Bag>();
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
              <tr key={item.id ?? item.activity.en}>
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
