type LocalizedText = {
  th: string;
  en: string;
};

type TextFunction = (value: LocalizedText | string) => string;

type MissionHistoryTableProps = {
  text: TextFunction;
};

const historyItems = [
  {
    id: "history-1",
    mission: {
      th: "เรียนให้ครบ 1 บทเรียน",
      en: "Complete 1 lesson",
    },
    type: "Learning",
    completedOn: {
      th: "วันนี้ 08:15",
      en: "Today 08:15",
    },
    points: 50,
    status: {
      th: "รับแล้ว",
      en: "Claimed",
    },
  },
  {
    id: "history-2",
    mission: {
      th: "ผ่าน Quiz 1 ครั้ง",
      en: "Pass 1 quiz",
    },
    type: "Learning",
    completedOn: {
      th: "เมื่อวาน 17:42",
      en: "Yesterday 17:42",
    },
    points: 50,
    status: {
      th: "รับแล้ว",
      en: "Claimed",
    },
  },
  {
    id: "history-3",
    mission: {
      th: "อัปเดตความคืบหน้า IDP",
      en: "Update IDP progress",
    },
    type: "Learning",
    completedOn: {
      th: "7 พ.ค. 2025 14:10",
      en: "May 7, 2025 14:10",
    },
    points: 25,
    status: {
      th: "รับแล้ว",
      en: "Claimed",
    },
  },
];

export default function MissionHistoryTable({ text }: MissionHistoryTableProps) {
  return (
    <section className="missions-history-card">
      <div className="missions-card-header">
        <h2>
          {text({
            th: "ประวัติภารกิจ",
            en: "Mission History",
          })}
        </h2>

        <p>
          {text({
            th: "ประวัติภารกิจที่ทำสำเร็จและคะแนนที่ได้รับ",
            en: "Completed mission history and earned points.",
          })}
        </p>
      </div>

      <div className="missions-table-wrap">
        <table className="status-table missions-history-table">
          <thead>
            <tr>
              <th>{text({ th: "ภารกิจ", en: "Mission" })}</th>
              <th>{text({ th: "ประเภท", en: "Type" })}</th>
              <th>{text({ th: "สำเร็จเมื่อ", en: "Completed On" })}</th>
              <th>{text({ th: "คะแนน", en: "Points" })}</th>
              <th>{text({ th: "สถานะ", en: "Status" })}</th>
            </tr>
          </thead>

          <tbody>
            {historyItems.map((item) => (
              <tr key={item.id}>
                <td>{text(item.mission)}</td>
                <td>{item.type}</td>
                <td>{text(item.completedOn)}</td>
                <td>{item.points}</td>
                <td>
                  <span className="missions-status status-claimed">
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