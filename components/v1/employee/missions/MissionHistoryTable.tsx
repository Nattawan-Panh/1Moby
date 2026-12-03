import { useV1Data, type V1Bag, type V1Any } from "@/components/v1/data";
type LocalizedText = {
  th: string;
  en: string;
};

type TextFunction = (value: LocalizedText | string) => string;

type MissionHistoryTableProps = {
  text: TextFunction;
};



export default function MissionHistoryTable({ text }: MissionHistoryTableProps) {
  const { historyItems } = useV1Data<V1Bag>();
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