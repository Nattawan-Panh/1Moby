"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useLanguage } from "@/components/v1/providers";

export type CatalogCourse = {
  id: string;
  titleTh?: string | null;
  descriptionTh?: string | null;
  href: string;
  title: string;
  category: string;
  description: string;
  lessons: number;
  duration: string;
  color: string;
  icon: string;
};

export type CatalogProgress = {
  completedLessons: number;
  progress: number;
  postTestScore: number;
  status: "Completed" | "In Progress" | "Not Started";
};


// ข้อความแปลสำหรับหน้า Course Catalog (ไม่เปลี่ยนข้อมูลที่ใช้บันทึกความคืบหน้า)
const translations: Record<string, string> = {
  "My Learning": "การเรียนของฉัน",
  "Course Catalog": "รายการหลักสูตร",
  "Explore available courses and continue developing your skills.": "สำรวจหลักสูตรที่เปิดให้เรียนและพัฒนาทักษะของคุณอย่างต่อเนื่อง",
  "← Back to My Learning": "← กลับไปหน้าการเรียนของฉัน",
  "Total Courses": "หลักสูตรทั้งหมด",
  "Available learning courses": "หลักสูตรที่เปิดให้เรียน",
  "Completed": "เรียนจบแล้ว",
  "Courses successfully completed": "หลักสูตรที่เรียนสำเร็จแล้ว",
  "In Progress": "กำลังเรียน",
  "Courses currently being studied": "หลักสูตรที่กำลังเรียนอยู่",
  "Not Started": "ยังไม่เริ่ม",
  "Courses waiting to be started": "หลักสูตรที่ยังไม่ได้เริ่ม",
  "Explore Courses": "สำรวจหลักสูตร",
  "Find the right course for your learning goals.": "ค้นหาหลักสูตรที่เหมาะกับเป้าหมายการเรียนรู้ของคุณ",
  "courses found": "หลักสูตรที่พบ",
  "Search courses...": "ค้นหาหลักสูตร...",
  "All Categories": "ทุกหมวดหมู่",
  "Technical Skill": "ทักษะทางเทคนิค",
  "Core Competency": "สมรรถนะหลัก",
  "All Status": "ทุกสถานะ",
  "Loading...": "กำลังโหลด...",
  "Lessons": "บทเรียน",
  "Learning Progress": "ความคืบหน้าการเรียน",
  "of": "จาก",
  "lessons completed": "บทเรียนที่เรียนจบแล้ว",
  "View Course →": "ดูหลักสูตร →",
  "Continue Learning →": "เรียนต่อ →",
  "Start Learning →": "เริ่มเรียน →",
  "No Courses Found": "ไม่พบหลักสูตร",
  "Try changing your search or filter settings.": "ลองเปลี่ยนคำค้นหาหรือตัวกรองอีกครั้ง",
  "Clear Filters": "ล้างตัวกรอง",
};


type Course = CatalogCourse;
type CourseProgress = CatalogProgress;

export default function CourseCatalogPage({ courses, progressData }: { courses: Course[]; progressData: Record<string, CourseProgress> }) {
  const { language } = useLanguage();
  const tr = (english: string) => language === "th" ? (translations[english] ?? english) : english;
  const courseTitle = (course: Course) => (language === "th" ? course.titleTh || course.title : course.title);
  const courseDescription = (course: Course) => (language === "th" ? course.descriptionTh || course.description : course.description);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All Categories");
  const [statusFilter, setStatusFilter] = useState("All Status");

  const loaded = true;
  const categories = [...new Set(courses.map((c) => c.category))];

  const filteredCourses = useMemo(() => {
    return courses.filter((course) => {
      const progress = progressData[course.id];

      const matchesSearch =
        [course.title, course.description, courseTitle(course), courseDescription(course)]
          .some((value) => value.toLowerCase().includes(search.toLowerCase()));

      const matchesCategory =
        category === "All Categories" ||
        course.category === category;

      const matchesStatus =
        statusFilter === "All Status" ||
        progress?.status === statusFilter;

      return matchesSearch && matchesCategory && matchesStatus;
    });
  }, [search, category, statusFilter, progressData, courses, language]); // eslint-disable-line react-hooks/exhaustive-deps

  const completedCount = courses.filter(
    (course) => progressData[course.id]?.status === "Completed"
  ).length;

  const inProgressCount = courses.filter(
    (course) => progressData[course.id]?.status === "In Progress"
  ).length;

  const notStartedCount = courses.filter(
    (course) => progressData[course.id]?.status === "Not Started"
  ).length;

  return (
    <main className="course-catalog-page">
      <div className="page-header">
        <div>
          <div className="breadcrumb">
            <Link href="/me/learning">{tr("My Learning")}</Link>
            <span>/</span>
            <span>{tr("Course Catalog")}</span>
          </div>

          <h1>{tr("Course Catalog")}</h1>

          <p>
            {tr("Explore available courses and continue developing your skills.")}
          </p>
        </div>

        <Link
          href="/me/learning"
          className="back-link"
        >
          {tr("← Back to My Learning")}
        </Link>
      </div>

      <div className="summary-grid">
        <div className="summary-card">
          <span>{tr("Total Courses")}</span>
          <strong>{courses.length}</strong>
          <small>{tr("Available learning courses")}</small>
        </div>

        <div className="summary-card">
          <span>{tr("Completed")}</span>
          <strong>{loaded ? completedCount : "—"}</strong>
          <small>{tr("Courses successfully completed")}</small>
        </div>

        <div className="summary-card">
          <span>{tr("In Progress")}</span>
          <strong>{loaded ? inProgressCount : "—"}</strong>
          <small>{tr("Courses currently being studied")}</small>
        </div>

        <div className="summary-card">
          <span>{tr("Not Started")}</span>
          <strong>{loaded ? notStartedCount : "—"}</strong>
          <small>{tr("Courses waiting to be started")}</small>
        </div>
      </div>

      <section className="catalog-section">
        <div className="section-heading">
          <div>
            <h2>{tr("Explore Courses")}</h2>
            <p>{tr("Find the right course for your learning goals.")}</p>
          </div>

          <span className="result-count">
            {filteredCourses.length} {tr("courses found")}
          </span>
        </div>

        <div className="filters">
          <input
            type="text"
            placeholder={tr("Search courses...")}
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />

          <select
            value={category}
            onChange={(event) => setCategory(event.target.value)}
          >
            <option value="All Categories">{tr("All Categories")}</option>
            {categories.map((c) => (
              <option key={c} value={c}>{tr(c)}</option>
            ))}
          </select>

          <select
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
          >
            <option value="All Status">{tr("All Status")}</option>
            <option value="Completed">{tr("Completed")}</option>
            <option value="In Progress">{tr("In Progress")}</option>
            <option value="Not Started">{tr("Not Started")}</option>
          </select>
        </div>

        <div className="course-grid">
          {filteredCourses.map((course) => {
            const progress = progressData[course.id];

            const status = progress?.status ?? "Not Started";
            const percentage = progress?.progress ?? 0;

            return (
              <article className="course-card" key={course.id}>
                <div
                  className="course-banner"
                  style={{ background: course.color }}
                >
                  <span className="banner-icon">{course.icon}</span>

                  <span className="banner-category">
                    {tr(course.category)}
                  </span>
                </div>

                <div className="course-body">
                  <div className="course-top">
                    <span className="course-type">
                      {tr(course.category)}
                    </span>

                    <span
                      className={`status ${
                        status === "Completed"
                          ? "completed"
                          : status === "In Progress"
                            ? "in-progress"
                            : "not-started"
                      }`}
                    >
                      {loaded ? tr(status) : tr("Loading...")}
                    </span>
                  </div>

                  <h3>{courseTitle(course)}</h3>

                  <p className="course-description">
                    {courseDescription(course)}
                  </p>

                  <div className="course-meta">
                    <span>📚 {course.lessons} {tr("Lessons")}</span>
                    <span>🕒 {language === "th" ? course.duration.replace("h", " ชม. ").replace("m", " นาที") : course.duration}</span>
                  </div>

                  <div className="progress-section">
                    <div className="progress-heading">
                      <span>{tr("Learning Progress")}</span>
                      <strong>{percentage}%</strong>
                    </div>

                    <div className="progress-track">
                      <div
                        className="progress-fill"
                        style={{
                          width: `${percentage}%`,
                          background: course.color,
                        }}
                      />
                    </div>

                    <div className="lesson-count">
                      {progress?.completedLessons ?? 0} {tr("of")}{" "}
                      {course.lessons} {tr("lessons completed")}
                    </div>
                  </div>

                  <Link
                    href={course.href}
                    className="course-button"
                  >
                    {status === "Completed"
                      ? tr("View Course →")
                      : status === "In Progress"
                        ? tr("Continue Learning →")
                        : tr("Start Learning →")}
                  </Link>
                </div>
              </article>
            );
          })}
        </div>

        {filteredCourses.length === 0 && (
          <div className="empty-state">
            <div>🔍</div>
            <h3>{tr("No Courses Found")}</h3>
            <p>
              {tr("Try changing your search or filter settings.")}
            </p>

            <button
              onClick={() => {
                setSearch("");
                setCategory("All Categories");
                setStatusFilter("All Status");
              }}
            >
              {tr("Clear Filters")}
            </button>
          </div>
        )}
      </section>

      <style jsx global>{`
        .course-catalog-page {
          padding: 32px;
          min-height: 100%;
          background: #f4f7fb;
          color: var(--text, #111827);
        }

        .course-catalog-page .page-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 20px;
          margin-bottom: 28px;
        }

        .course-catalog-page .breadcrumb {
          display: flex;
          gap: 12px;
          align-items: center;
          color: #64748b;
          font-size: 13px;
          margin-bottom: 20px;
        }

        .course-catalog-page .page-header h1 {
          font-size: 28px;
          font-weight: 750;
          margin: 0 0 8px;
        }

        .course-catalog-page .page-header p {
          margin: 0;
          color: #64748b;
          font-size: 14px;
        }

        .course-catalog-page .summary-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 16px;
          margin-bottom: 32px;
        }

        .course-catalog-page .summary-card {
          background: var(--surface, white);
          border: 1px solid var(--border, #e5e7eb);
          border-radius: 12px;
          padding: 22px;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .course-catalog-page .summary-card span {
          color: #64748b;
          font-size: 13px;
        }

        .course-catalog-page .summary-card strong {
          font-size: 27px;
          font-weight: 750;
        }

        .course-catalog-page .summary-card small {
          color: #64748b;
          font-size: 12px;
        }

        .course-catalog-page .catalog-section {
          margin-top: 12px;
        }

        .course-catalog-page .section-heading {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          margin-bottom: 20px;
        }

        .course-catalog-page .section-heading h2 {
          margin: 0 0 8px;
          font-size: 21px;
        }

        .course-catalog-page .section-heading p {
          color: #64748b;
          font-size: 14px;
          margin: 0;
        }

        .course-catalog-page .result-count {
          color: #64748b;
          font-size: 13px;
        }

        .course-catalog-page .filters {
          display: grid;
          grid-template-columns: minmax(0, 1fr) 220px 190px;
          gap: 14px;
          margin-bottom: 24px;
        }

        .course-catalog-page .filters input,
        .course-catalog-page .filters select {
          width: 100%;
          min-width: 0;
          background: white;
          border: 1px solid #e5e7eb;
          border-radius: 9px;
          padding: 13px 14px;
          color: #111827;
          font-size: 14px;
          outline: none;
        }

        .course-catalog-page .filters input:focus,
        .course-catalog-page .filters select:focus {
          border-color: #0066ff;
        }

        .course-catalog-page .course-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 20px;
        }

        .course-catalog-page .course-card {
          background: var(--surface, white);
          border: 1px solid var(--border, #e5e7eb);
          border-radius: 13px;
          overflow: hidden;
          display: flex;
          flex-direction: column;
        }

        .course-catalog-page .course-banner {
          min-height: 145px;
          padding: 20px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          align-items: flex-start;
          color: white;
        }

        .course-catalog-page .banner-icon {
          font-size: 42px;
        }

        .course-catalog-page .banner-category {
          font-size: 13px;
          font-weight: 700;
        }

        .course-catalog-page .course-body {
          padding: 22px;
          display: flex;
          flex-direction: column;
          flex: 1;
        }

        .course-catalog-page .course-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 10px;
          margin-bottom: 14px;
        }

        .course-catalog-page .course-type {
          color: #64748b;
          font-size: 12px;
        }

        .course-catalog-page .status {
          border-radius: 20px;
          padding: 6px 9px;
          font-size: 11px;
          font-weight: 700;
          white-space: nowrap;
        }

        .course-catalog-page .status.completed {
          background: #dcfce7;
          color: #15803d;
        }

        .course-catalog-page .status.in-progress {
          background: #dbeafe;
          color: #1d4ed8;
        }

        .course-catalog-page .status.not-started {
          background: #f1f5f9;
          color: #64748b;
        }

        .course-catalog-page .course-body h3 {
          font-size: 17px;
          line-height: 1.5;
          margin: 0 0 12px;
          min-height: 50px;
        }

        .course-catalog-page .course-description {
          font-size: 13px;
          color: #64748b;
          line-height: 1.7;
          min-height: 88px;
          margin: 0 0 18px;
        }

        .course-catalog-page .course-meta {
          display: flex;
          justify-content: space-between;
          gap: 10px;
          font-size: 12px;
          color: #64748b;
          margin-bottom: 22px;
        }

        .course-catalog-page .progress-section {
          margin-top: auto;
          margin-bottom: 22px;
        }

        .course-catalog-page .progress-heading {
          display: flex;
          justify-content: space-between;
          gap: 12px;
          margin-bottom: 10px;
          font-size: 12px;
          color: #64748b;
        }

        .course-catalog-page .progress-heading strong {
          color: #111827;
        }

        .course-catalog-page .progress-track {
          width: 100%;
          height: 9px;
          background: #e5e7eb;
          border-radius: 10px;
          overflow: hidden;
        }

        .course-catalog-page .progress-fill {
          height: 100%;
          border-radius: 10px;
          transition: width 0.3s;
        }

        .course-catalog-page .lesson-count {
          margin-top: 10px;
          font-size: 12px;
          color: #64748b;
        }

        .course-catalog-page .empty-state {
          padding: 55px 20px;
          background: white;
          border: 1px solid #e5e7eb;
          border-radius: 12px;
          text-align: center;
        }

        .course-catalog-page .empty-state > div {
          font-size: 40px;
        }

        .course-catalog-page .empty-state h3 {
          margin-bottom: 8px;
        }

        .course-catalog-page .empty-state p {
          color: #64748b;
          font-size: 14px;
        }

        .course-catalog-page .empty-state button {
          margin-top: 12px;
          background: #0066ff;
          color: white;
          border: none;
          padding: 12px 20px;
          border-radius: 8px;
          cursor: pointer;
          font-weight: 600;
        }

        @media (max-width: 1200px) {
          .course-catalog-page .course-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .course-catalog-page .summary-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (max-width: 800px) {
          .course-catalog-page {
            padding: 20px;
          }

          .course-catalog-page .page-header {
            align-items: flex-start;
            flex-direction: column;
          }

          .course-catalog-page .filters {
            grid-template-columns: 1fr;
          }

          .course-catalog-page .course-grid {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 480px) {
          .course-catalog-page .summary-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      <style jsx global>{`
        .course-catalog-page .breadcrumb a,
        .course-catalog-page .back-link {
          color: #0066ff;
          text-decoration: none;
          font-size: 14px;
          font-weight: 600;
        }

        .course-catalog-page .course-button {
          display: block;
          width: 100%;
          background: #0066ff;
          color: white;
          padding: 13px;
          border-radius: 9px;
          text-decoration: none;
          text-align: center;
          font-size: 14px;
          font-weight: 700;
        }

        .course-catalog-page .course-button:hover {
          background: #0052cc;
        }
      `}</style>
    </main>
  );
}