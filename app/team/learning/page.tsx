import { getLang, requireRole } from "@/lib/session";
import { tr } from "@/lib/i18n";
import { teamData } from "@/lib/team";
import { unlockCourse } from "../actions";
import { Card, Kpi, Person, Bar, StatusBadge, Empty, fullName } from "@/components/ui";
import { Submit } from "@/components/client";

export default async function TeamLearning() {
  const me = await requireRole("MANAGER", "ADMIN");
  const lang = await getLang();
  const t = tr(lang);
  const d = await teamData(me);
  const locked = d.enrollments.filter((e) => e.status === "LOCKED");
  const completed = d.enrollments.filter((e) => e.status === "COMPLETED").length;
  const avg = d.enrollments.length ? Math.round(d.enrollments.reduce((a, e) => a + e.progress, 0) / d.enrollments.length) : 0;
  const name = (id: string) => { const m = d.members.find((x) => x.id === id); return m ? fullName(m) : "–"; };
  return (
    <>
      <div className="grid g4">
        <Kpi label={t("ลงทะเบียน", "Enrollments")} value={d.enrollments.length} />
        <Kpi label={t("เรียนจบ", "Completed")} value={completed} tone="green" />
        <Kpi label={t("ความคืบหน้าเฉลี่ย", "Avg progress")} value={`${avg}%`} bar={avg} />
        <Kpi label={t("ถูกล็อก (สอบไม่ผ่าน 3 ครั้ง)", "Locked (3 fails)")} value={locked.length} tone="red" />
      </div>
      {locked.length > 0 && (
        <Card title={t("คอร์สที่ถูกล็อก — ต้องพูดคุยกับพนักงานก่อนปลดล็อก", "Locked courses — talk with the employee before unlocking")}>
          <table className="t"><tbody>{locked.map((e) => (
            <tr key={e.id}><td><b>{name(e.userId)}</b></td><td>{e.course.title}</td><td>{t("คะแนนสูงสุด", "Best")} {e.posttestBest}%</td>
              <td className="right"><form action={unlockCourse}><input type="hidden" name="enrollmentId" value={e.id} /><Submit className="btn btn-primary btn-sm" confirm={t("ปลดล็อกและให้สอบใหม่ 3 ครั้ง?", "Unlock and allow 3 new attempts?")}>{t("ปลดล็อก", "Unlock")}</Submit></form></td></tr>
          ))}</tbody></table>
        </Card>
      )}
      <Card title={t("ความคืบหน้ารายบุคคล", "Progress by member")}>
        {d.members.length ? <table className="t"><thead><tr><th>{t("พนักงาน", "Employee")}</th><th className="center">{t("คอร์ส", "Courses")}</th><th className="center">{t("จบ", "Done")}</th><th style={{ width: 180 }}>{t("เฉลี่ย", "Average")}</th><th>{t("กำลังเรียน", "Currently learning")}</th></tr></thead>
          <tbody>{d.members.map((m) => { const en = d.enrollments.filter((e) => e.userId === m.id); const p = en.length ? Math.round(en.reduce((a, e) => a + e.progress, 0) / en.length) : 0; return (
            <tr key={m.id}><td><Person name={fullName(m)} sub={m.position} href={`/team/members/${m.id}`} /></td><td className="center">{en.length}</td><td className="center">{en.filter((e) => e.status === "COMPLETED").length}</td>
              <td><Bar value={p} tone="green" /><span className="xs muted">{p}%</span></td>
              <td>{en.filter((e) => e.status !== "COMPLETED").slice(0, 2).map((e) => <div key={e.id} className="row xs"><span className="grow">{e.course.title}</span><StatusBadge status={e.status} lang={lang} /></div>)}</td></tr>
          ); })}</tbody></table> : <Empty title={t("ไม่มีสมาชิก", "No members")} />}
      </Card>
    </>
  );
}
