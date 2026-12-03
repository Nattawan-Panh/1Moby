import Link from "next/link";
import { notFound } from "next/navigation";
import { eq } from "drizzle-orm";
import { db, schema } from "@/db";
import { canView, getLang, requireRole } from "@/lib/session";
import { tr } from "@/lib/i18n";
import { latestResult } from "@/lib/services/assessment";
import { idpOverview, myEnrollments } from "@/lib/queries";
import { Card, GapBadge, GapNum, GroupTag, StatusBadge, Bar, Empty } from "@/components/ui";
import { v1TeamData } from "@/lib/v1team";
import { TeamMemberProfile } from "@/components/v1/nested/TeamPages";
import { Radar } from "@/components/charts";

export default async function MemberProfile({ params }: { params: Promise<{ id: string }> }) {
  const me = await requireRole("MANAGER", "ADMIN");
  const lang = await getLang();
  const t = tr(lang);
  const { id } = await params;
  const u = await db.query.users.findFirst({ where: eq(schema.users.id, id), with: { manager: true } });
  if (!u || !(await canView(me, id))) notFound();
  const r = await latestResult(id);
  const idp = await idpOverview(id);
  const ens = await myEnrollments(id);
  const scores = r?.scores.filter((s) => s.managerScore !== null).sort((a, b) => a.competency.order - b.competency.order) ?? [];
  const data = await v1TeamData(me);
  const employee = data.members.find((m) => m.id === id) ?? null;
  return (
    <TeamMemberProfile
      employee={employee}
      extra={
        <div className="nx">
          <div className="row" style={{ justifyContent: "flex-end" }}>
            <Link href={`/team/idp/${u.id}`} className="btn btn-outline">IDP</Link>
            {r && <Link href={`/team/assessment/${r.id}`} className="btn btn-primary">{t("ผลประเมิน", "Assessment")}</Link>}
          </div>
      <div className="grid g-40">
            <Card title={t("โปรไฟล์สมรรถนะ", "Competency Profile")}>{scores.length ? <><Radar labels={scores.map((s) => s.competency.nameEn)} values={scores.map((s) => s.managerScore)} expected={scores.map((s) => s.expected)} size={260} /><div className="chart-legend"><span><i style={{ background: "var(--primary)" }} />Score</span><span><i style={{ background: "var(--yellow)" }} />Expected</span></div></> : <Empty title={t("ยังไม่มีผล", "No result")} />}</Card>
            <Card title="Gap Analysis">
              <table className="t"><thead><tr><th>Competency</th><th /><th className="center">Self</th><th className="center">Mgr</th><th className="center">Exp</th><th className="center">Gap</th><th /></tr></thead>
                <tbody>{scores.map((s) => <tr key={s.id}><td><b>{s.competency.nameEn}</b></td><td><GroupTag group={s.competency.group} /></td><td className="center">{s.selfScore ?? "–"}</td><td className="center"><b>{s.managerScore}</b></td><td className="center">{s.expected}</td><td className="center"><GapNum gap={s.gap} /></td><td><GapBadge gap={s.gap} lang={lang} /></td></tr>)}</tbody></table>
            </Card>
          </div>
          <div className="grid g2">
            <Card title={t("เป้าหมาย IDP", "IDP Goals")} action={<Link href={`/team/idp/${u.id}`} className="link">{t("จัดการ", "Manage")} →</Link>}>
              {idp.goals.length ? <div className="stack" style={{ gap: 10 }}>{idp.goals.map((g) => <div key={g.id}><div className="row between small"><b>{g.title}</b><StatusBadge status={g.status} lang={lang} /></div><div className="mt8"><Bar value={idp.goalProgress(g)} /></div></div>)}</div> : <Empty title={t("ยังไม่มี IDP", "No IDP")} />}
            </Card>
            <Card title={t("การเรียน", "Learning")}>
              {ens.length ? <table className="t"><tbody>{ens.map((e) => <tr key={e.id}><td><b>{e.course.title}</b></td><td style={{ width: 120 }}><Bar value={e.progress} /></td><td><StatusBadge status={e.status} lang={lang} /></td></tr>)}</tbody></table> : <Empty title={t("ยังไม่มีคอร์ส", "No courses")} />}
            </Card>
          </div>
        </div>
      }
    />
  );
}
