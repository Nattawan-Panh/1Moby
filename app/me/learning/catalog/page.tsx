import Link from "next/link";
import { and, eq, ilike, or } from "drizzle-orm";
import { BookOpen, Clock } from "lucide-react";
import { db, schema } from "@/db";
import { getLang, requireUser } from "@/lib/session";
import { tr } from "@/lib/i18n";
import { Tabs, StatusBadge, Badge, Empty } from "@/components/ui";
import { AutoSelect } from "@/components/client";

export default async function Catalog({ searchParams }: { searchParams: Promise<{ q?: string; cat?: string }> }) {
  const user = await requireUser();
  const lang = await getLang();
  const t = tr(lang);
  const { q = "", cat = "" } = await searchParams;
  const conds = [eq(schema.courses.published, true)];
  if (q) conds.push(or(ilike(schema.courses.title, `%${q}%`), ilike(schema.courses.description, `%${q}%`))!);
  if (cat) conds.push(eq(schema.courses.category, cat));
  const courses = await db.query.courses.findMany({ where: and(...conds), with: { lessons: true, competencies: { with: { competency: true } } }, orderBy: (c, { asc }) => [asc(c.code)] });
  const cats = [...new Set((await db.select({ c: schema.courses.category }).from(schema.courses)).map((r) => r.c))];
  const ens = await db.query.enrollments.findMany({ where: eq(schema.enrollments.userId, user.id) });
  return (
    <>
      <Tabs active="all" items={[
        { key: "mine", label: t("การเรียนของฉัน", "My Learning"), href: "/me/learning" },
        { key: "all", label: t("คอร์สทั้งหมด", "All Courses"), href: "/me/learning/catalog" },
        { key: "paths", label: "Learning Paths", href: "/me/learning?tab=paths" },
        { key: "rec", label: t("แนะนำสำหรับคุณ", "Recommended for You"), href: "/me/learning?tab=rec" },
        { key: "done", label: t("เรียนจบแล้ว", "Completed"), href: "/me/learning?tab=done" },
      ]} />
      <form className="filters">
        <input className="input sm" name="q" defaultValue={q} placeholder={t("ค้นหาคอร์ส…", "Search courses…")} style={{ width: 260 }} />
        <AutoSelect name="cat" value={cat} options={[{ value: "", label: t("ทุกหมวด", "All categories") }, ...cats.map((c) => ({ value: c, label: c }))]} />
        <button className="btn btn-outline btn-sm">{t("ค้นหา", "Search")}</button>
        <span className="muted small" style={{ marginLeft: "auto" }}>{courses.length} {t("คอร์ส", "courses")}</span>
      </form>
      {courses.length ? (
        <div className="grid g4">
          {courses.map((c) => {
            const e = ens.find((x) => x.courseId === c.id);
            return (
              <Link key={c.id} href={`/me/learning/course/${c.id}`} className="card course-card">
                <div className="course-cover" style={{ background: `linear-gradient(135deg, ${c.coverColor}, #0a2a8f)` }}>
                  <span className="xs" style={{ opacity: 0.85 }}>{c.category}</span><b>{c.title}</b>
                </div>
                <div className="course-body">
                  <p className="xs muted" style={{ display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>{c.description}</p>
                  <div className="row wrap">{c.competencies.map((cc) => <Badge key={cc.competencyId} tone="blue">{cc.competency.nameEn}</Badge>)}</div>
                  <div className="row xs muted" style={{ marginTop: "auto" }}><BookOpen size={13} /> {c.lessons.length} {t("บท", "lessons")} <Clock size={13} /> {c.durationMin} min · {c.difficulty}</div>
                  {e && <StatusBadge status={e.status} lang={lang} />}
                </div>
              </Link>
            );
          })}
        </div>
      ) : <Empty title={t("ไม่พบคอร์ส", "No courses found")} />}
    </>
  );
}
