import { notFound } from "next/navigation";
import { eq } from "drizzle-orm";
import { Plus, PlayCircle, FileText, Trash2 } from "lucide-react";
import { db, schema } from "@/db";
import { getLang, requireRole } from "@/lib/session";
import { tr } from "@/lib/i18n";
import { saveCourse, saveLesson, deleteLesson, saveQuestion, deleteQuestion } from "../../../actions";
import { Card, PageHead, Tabs, Badge, GroupTag, Empty } from "@/components/ui";
import { Modal, Submit } from "@/components/client";

export default async function CourseEditor({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ tab?: string }> }) {
  await requireRole("ADMIN");
  const lang = await getLang();
  const t = tr(lang);
  const { id } = await params;
  const { tab = "details" } = await searchParams;
  const isNew = id === "new";
  const c = isNew ? undefined : await db.query.courses.findFirst({ where: eq(schema.courses.id, id), with: { lessons: true, questions: true, competencies: true } });
  if (!isNew && !c) notFound();
  const comps = await db.query.competencies.findMany({ where: eq(schema.competencies.active, true), orderBy: (x, { asc }) => [asc(x.order)] });
  const lessons = [...(c?.lessons ?? [])].sort((a, b) => a.order - b.order);
  type L = (typeof lessons)[number];
  type Q = NonNullable<typeof c>["questions"][number];
  const lessonForm = (l?: L) => (
    <form action={saveLesson} className="form">
      <input type="hidden" name="courseId" value={id} />{l && <input type="hidden" name="id" value={l.id} />}
      <div className="grid g3">
        <div className="field"><label>{t("ลำดับ", "Order")}</label><input className="input" type="number" name="order" defaultValue={l?.order ?? lessons.length + 1} /></div>
        <div className="field"><label>{t("ประเภท", "Type")}</label><select className="select" name="type" defaultValue={l?.type ?? "VIDEO"}><option value="VIDEO">Video</option><option value="PDF">PDF</option></select></div>
        <div className="field"><label>{t("นาที", "Minutes")}</label><input className="input" type="number" name="durationMin" defaultValue={l?.durationMin ?? 10} /></div>
      </div>
      <div className="field"><label>{t("ชื่อบทเรียน", "Title")}</label><input className="input" name="title" required defaultValue={l?.title} /></div>
      <div className="field"><label>{t("ลิงก์วิดีโอ/PDF (YouTube, MP4, PDF URL)", "Video / PDF URL (YouTube, MP4, PDF)")}</label><input className="input" name="contentUrl" type="url" defaultValue={l?.contentUrl ?? ""} /></div>
      <div className="field"><label>{t("หรืออัปโหลดไฟล์ (≤ 25MB)", "or upload a file (≤ 25MB)")}</label><input className="input" type="file" name="file" accept="video/mp4,application/pdf" />{l?.fileId && <span className="help">{t("มีไฟล์แล้ว — อัปโหลดใหม่เพื่อแทนที่", "A file is attached — upload to replace")}</span>}</div>
      <div className="field"><label>{t("เนื้อหา/สรุปบทเรียน", "Lesson text / summary")}</label><textarea className="textarea" name="summary" rows={6} defaultValue={l?.summary ?? ""} /></div>
      <Submit>{t("บันทึกบทเรียน", "Save lesson")}</Submit>
    </form>
  );
  const qForm = (q?: Q) => (
    <form action={saveQuestion} className="form">
      <input type="hidden" name="courseId" value={id} />{q && <input type="hidden" name="id" value={q.id} />}
      <div className="field"><label>{t("ใช้กับ", "Used in")}</label><select className="select" name="lessonId" defaultValue={q?.lessonId ?? ""}><option value="">{t("คลังข้อสอบ Pre/Post-test", "Pre/Post-test bank")}</option>{lessons.map((l) => <option key={l.id} value={l.id}>Quiz — {l.order}. {l.title}</option>)}</select></div>
      <div className="field"><label>{t("คำถาม", "Question")}</label><textarea className="textarea" name="text" required defaultValue={q?.text} /></div>
      {[0, 1, 2, 3].map((i) => <div key={i} className="row"><input type="radio" name="correctIndex" value={i} defaultChecked={(q?.correctIndex ?? 0) === i} /><input className="input" name={`opt${i}`} defaultValue={q?.options[i] ?? ""} placeholder={`${t("ตัวเลือก", "Option")} ${i + 1}`} /></div>)}
      <span className="help">{t("เลือกวงกลมหน้าคำตอบที่ถูก", "Select the radio next to the correct answer")}</span>
      <Submit>{t("บันทึกคำถาม", "Save question")}</Submit>
    </form>
  );
  const bank = c?.questions.filter((q) => q.kind === "TEST") ?? [];
  return (
    <>
      <PageHead crumbs={[{ label: "LMS", href: "/admin/lms" }, { label: c?.title ?? t("คอร์สใหม่", "New course") }]} title={c?.title ?? t("สร้างคอร์ส", "Create course")} />
      {c && <Tabs active={tab} items={[{ key: "details", label: t("รายละเอียดและ Mapping", "Details & Mapping"), href: `/admin/lms/courses/${id}` }, { key: "lessons", label: t("บทเรียน", "Lessons"), href: `/admin/lms/courses/${id}?tab=lessons`, count: lessons.length }, { key: "questions", label: "Quiz & Test bank", href: `/admin/lms/courses/${id}?tab=questions`, count: c.questions.length }]} />}
      {tab === "details" && (
        <Card>
          <form action={saveCourse} className="form">
            {c && <input type="hidden" name="id" value={c.id} />}
            <div className="grid g4">
              <div className="field"><label>Code</label><input className="input" name="code" required defaultValue={c?.code} /></div>
              <div className="field"><label>{t("หมวด", "Category")}</label><input className="input" name="category" required defaultValue={c?.category ?? "Core Competency"} list="cats" /><datalist id="cats"><option>Core Competency</option><option>Leadership</option><option>Software Engineering</option></datalist></div>
              <div className="field"><label>{t("ระดับ", "Difficulty")}</label><select className="select" name="difficulty" defaultValue={c?.difficulty ?? "Beginner"}><option>Beginner</option><option>Intermediate</option><option>Advanced</option></select></div>
              <div className="field"><label>{t("ระยะเวลา (นาที)", "Duration (min)")}</label><input className="input" type="number" name="durationMin" defaultValue={c?.durationMin ?? 60} /></div>
              <div className="field"><label>Title (EN)</label><input className="input" name="title" required defaultValue={c?.title} /></div>
              <div className="field"><label>ชื่อ (TH)</label><input className="input" name="titleTh" defaultValue={c?.titleTh ?? ""} /></div>
              <div className="field"><label>{t("ผู้สอน", "Instructor")}</label><input className="input" name="instructor" defaultValue={c?.instructor ?? ""} /></div>
              <div className="field"><label>{t("สีปก", "Cover color")}</label><input className="input" type="color" name="coverColor" defaultValue={c?.coverColor ?? "#006BFF"} style={{ height: 40 }} /></div>
              <div className="field"><label>{t("เกณฑ์ผ่าน Post-test (%)", "Post-test pass mark (%)")}</label><input className="input" type="number" name="passingScore" min={1} max={100} defaultValue={c?.passingScore ?? 70} /></div>
            </div>
            <div className="field"><label>{t("คำอธิบาย", "Description")}</label><textarea className="textarea" name="description" required defaultValue={c?.description} /></div>
            <div className="field"><label>{t("Competency ที่คอร์สนี้พัฒนา (ใช้สำหรับ AI Recommendation)", "Competencies this course develops (used by AI recommendation)")}</label>
              <div className="grid g3">{comps.map((x) => <label key={x.id} className="check small"><input type="checkbox" name="competencyIds" value={x.id} defaultChecked={c?.competencies.some((cc) => cc.competencyId === x.id)} /> <GroupTag group={x.group} /> {x.nameEn}</label>)}</div></div>
            <div className="row"><label className="check"><input type="checkbox" name="pretestEnabled" defaultChecked={c?.pretestEnabled ?? true} /> Pre-test</label><label className="check"><input type="checkbox" name="published" defaultChecked={c?.published ?? true} /> Published</label></div>
            <div className="row end"><Submit>{t("บันทึกคอร์ส", "Save course")}</Submit></div>
          </form>
        </Card>
      )}
      {c && tab === "lessons" && (
        <Card title={t("บทเรียน (Content Library: Video / PDF)", "Lessons (Content Library: Video / PDF)")} action={<Modal trigger={<><Plus /> {t("เพิ่มบทเรียน", "Add lesson")}</>} title={t("เพิ่มบทเรียน", "Add lesson")} wide>{lessonForm()}</Modal>}>
          {lessons.length ? <div className="stack" style={{ gap: 8 }}>{lessons.map((l) => (
            <div key={l.id} className="lesson-row">{l.type === "VIDEO" ? <PlayCircle size={18} color="var(--primary)" /> : <FileText size={18} color="var(--orange)" />}
              <div className="grow"><b className="small">{l.order}. {l.title}</b><div className="xs muted">{l.type} · {l.durationMin} min · {l.fileId ? t("ไฟล์อัปโหลด", "uploaded file") : l.contentUrl ? l.contentUrl.slice(0, 50) : t("ข้อความ", "text only")} · Quiz {c.questions.filter((q) => q.lessonId === l.id).length}/5</div></div>
              <Modal trigger={t("แก้ไข", "Edit")} triggerClass="btn btn-outline btn-sm" title={l.title} wide>{lessonForm(l)}</Modal>
              <form action={deleteLesson}><input type="hidden" name="id" value={l.id} /><input type="hidden" name="courseId" value={id} /><Submit className="btn btn-ghost btn-sm" confirm={t("ลบบทเรียน?", "Delete lesson?")}><Trash2 /></Submit></form>
            </div>
          ))}</div> : <Empty title={t("ยังไม่มีบทเรียน", "No lessons")} />}
        </Card>
      )}
      {c && tab === "questions" && (
        <Card title="Quiz & Test bank" sub={t(`Quiz ในบท ≤ 5 ข้อ · Post-test สุ่ม 10 ข้อจากคลัง (ควรมี 25+ ข้อ) · คลังปัจจุบัน ${bank.length} ข้อ`, `In-lesson quiz ≤ 5 · Post-test draws 10 from the bank (25+ recommended) · bank now ${bank.length}`)}
          action={<Modal trigger={<><Plus /> {t("เพิ่มคำถาม", "Add question")}</>} title={t("เพิ่มคำถาม", "Add question")} wide>{qForm()}</Modal>}>
          {bank.length < 25 && <div className="alert alert-warn">{t("คลังข้อสอบควรมีอย่างน้อย 25 ข้อ", "The test bank should have at least 25 questions")}</div>}
          <table className="t"><thead><tr><th>{t("ใช้กับ", "Used in")}</th><th>{t("คำถาม", "Question")}</th><th>{t("คำตอบที่ถูก", "Correct answer")}</th><th /></tr></thead>
            <tbody>{[...c.questions].sort((a, b) => (a.lessonId ?? "z").localeCompare(b.lessonId ?? "z")).map((q) => (
              <tr key={q.id}><td>{q.lessonId ? <Badge tone="purple">Quiz L{lessons.find((l) => l.id === q.lessonId)?.order}</Badge> : <Badge tone="blue">Test bank</Badge>}</td>
                <td className="small" style={{ maxWidth: 480 }}>{q.text}</td><td className="small muted" style={{ maxWidth: 260 }}>{q.options[q.correctIndex]}</td>
                <td><div className="row" style={{ gap: 4 }}><Modal trigger={t("แก้ไข", "Edit")} triggerClass="btn btn-outline btn-sm" title={t("แก้ไขคำถาม", "Edit question")} wide>{qForm(q)}</Modal>
                  <form action={deleteQuestion}><input type="hidden" name="id" value={q.id} /><input type="hidden" name="courseId" value={id} /><Submit className="btn btn-ghost btn-sm" confirm="Delete?"><Trash2 /></Submit></form></div></td></tr>
            ))}</tbody></table>
        </Card>
      )}
    </>
  );
}
