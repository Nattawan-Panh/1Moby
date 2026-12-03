"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useLanguage } from "@/providers/LanguageProvider";

type Question = {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
};

type QuizCourse = {
  id: number;
  title: string;
  questions: Question[];
};

const quizCourses: QuizCourse[] = [
  {
    id: 1,
    title: "Software Engineering Fundamentals",
    questions: [
      {
        id: 1,
        question: "What does SDLC stand for?",
        options: [
          "Software Development Life Cycle",
          "System Data Learning Course",
          "Software Design Logic Code",
          "System Development Language Control",
        ],
        correctAnswer: 0,
      },
      {
        id: 2,
        question: "Which phase focuses on understanding user needs?",
        options: [
          "Deployment",
          "Requirements Analysis",
          "Maintenance",
          "Testing",
        ],
        correctAnswer: 1,
      },
      {
        id: 3,
        question: "What is the main purpose of software testing?",
        options: [
          "To increase file size",
          "To replace developers",
          "To identify defects",
          "To remove documentation",
        ],
        correctAnswer: 2,
      },
      {
        id: 4,
        question: "Which tool is commonly used for version control?",
        options: [
          "Figma",
          "Git",
          "Photoshop",
          "Excel",
        ],
        correctAnswer: 1,
      },
      {
        id: 5,
        question: "What is a software requirement?",
        options: [
          "A description of a needed feature or constraint",
          "A type of programming language",
          "A computer hardware component",
          "A software license only",
        ],
        correctAnswer: 0,
      },
    ],
  },
  {
    id: 2,
    title: "Effective Communication",
    questions: [
      {
        id: 1,
        question: "What is active listening?",
        options: [
          "Interrupting the speaker",
          "Paying attention and understanding the speaker",
          "Ignoring feedback",
          "Speaking continuously",
        ],
        correctAnswer: 1,
      },
      {
        id: 2,
        question: "Which behavior supports effective teamwork?",
        options: [
          "Avoiding communication",
          "Ignoring team members",
          "Sharing information clearly",
          "Refusing feedback",
        ],
        correctAnswer: 2,
      },
      {
        id: 3,
        question: "What should you do when a message is unclear?",
        options: [
          "Make assumptions",
          "Ask for clarification",
          "Ignore the message",
          "Change the subject",
        ],
        correctAnswer: 1,
      },
      {
        id: 4,
        question: "Which is an example of non-verbal communication?",
        options: [
          "Email",
          "Written report",
          "Body language",
          "Phone conversation",
        ],
        correctAnswer: 2,
      },
      {
        id: 5,
        question: "How should workplace conflicts be handled?",
        options: [
          "Through respectful discussion",
          "By avoiding everyone",
          "By blaming coworkers",
          "By refusing to listen",
        ],
        correctAnswer: 0,
      },
    ],
  },
  {
    id: 3,
    title: "Agile Project Management",
    questions: [
      {
        id: 1,
        question: "What is a key principle of Agile?",
        options: [
          "Avoiding feedback",
          "Responding to change",
          "Never testing software",
          "Working without collaboration",
        ],
        correctAnswer: 1,
      },
      {
        id: 2,
        question: "What is a Sprint in Scrum?",
        options: [
          "A fixed-length period of work",
          "A programming language",
          "A database system",
          "A testing framework",
        ],
        correctAnswer: 0,
      },
      {
        id: 3,
        question: "Who is responsible for ordering the Product Backlog?",
        options: [
          "Scrum Master",
          "Product Owner",
          "Customer Support",
          "System Administrator",
        ],
        correctAnswer: 1,
      },
      {
        id: 4,
        question: "What is the purpose of a Daily Scrum?",
        options: [
          "To replace Sprint Planning",
          "To approve employee salaries",
          "To inspect progress and adapt the plan",
          "To publish the final product",
        ],
        correctAnswer: 2,
      },
      {
        id: 5,
        question: "What is a Product Backlog?",
        options: [
          "An ordered list of work needed for the product",
          "A list of employee passwords",
          "A database backup",
          "A collection of completed invoices",
        ],
        correctAnswer: 0,
      },
    ],
  },
];


// คำแปลแยกจากข้อมูลต้นฉบับ เพื่อคงลำดับคำตอบที่ถูกต้องทุกข้อ
const thaiQuiz: Record<number, { title: string; questions: { question: string; options: string[] }[] }> = {
  1: {
    title: "พื้นฐานวิศวกรรมซอฟต์แวร์",
    questions: [
      { question: "SDLC ย่อมาจากอะไร?", options: ["วงจรชีวิตการพัฒนาซอฟต์แวร์", "หลักสูตรการเรียนรู้ข้อมูลระบบ", "รหัสตรรกะการออกแบบซอฟต์แวร์", "การควบคุมภาษาพัฒนาระบบ"] },
      { question: "ขั้นตอนใดเน้นการทำความเข้าใจความต้องการของผู้ใช้?", options: ["การนำระบบไปใช้งาน", "การวิเคราะห์ความต้องการ", "การบำรุงรักษา", "การทดสอบ"] },
      { question: "วัตถุประสงค์หลักของการทดสอบซอฟต์แวร์คืออะไร?", options: ["เพิ่มขนาดไฟล์", "ทำหน้าที่แทนนักพัฒนา", "ค้นหาข้อบกพร่อง", "ลบเอกสารประกอบ"] },
      { question: "เครื่องมือใดนิยมใช้ควบคุมเวอร์ชัน?", options: ["Figma", "Git", "Photoshop", "Excel"] },
      { question: "ความต้องการของซอฟต์แวร์คืออะไร?", options: ["คำอธิบายคุณสมบัติหรือข้อจำกัดที่จำเป็น", "ประเภทของภาษาโปรแกรม", "ส่วนประกอบฮาร์ดแวร์คอมพิวเตอร์", "เฉพาะใบอนุญาตซอฟต์แวร์"] },
    ],
  },
  2: {
    title: "การสื่อสารอย่างมีประสิทธิภาพ",
    questions: [
      { question: "การฟังอย่างตั้งใจ (Active Listening) คืออะไร?", options: ["พูดแทรกผู้พูด", "ตั้งใจฟังและทำความเข้าใจผู้พูด", "ไม่สนใจข้อเสนอแนะ", "พูดอย่างต่อเนื่อง"] },
      { question: "พฤติกรรมใดช่วยให้ทำงานเป็นทีมได้อย่างมีประสิทธิภาพ?", options: ["หลีกเลี่ยงการสื่อสาร", "ไม่สนใจสมาชิกทีม", "แบ่งปันข้อมูลอย่างชัดเจน", "ปฏิเสธข้อเสนอแนะ"] },
      { question: "ควรทำอย่างไรเมื่อข้อความไม่ชัดเจน?", options: ["คาดเดาเอาเอง", "ถามเพื่อขอความชัดเจน", "เพิกเฉยต่อข้อความ", "เปลี่ยนหัวข้อสนทนา"] },
      { question: "ข้อใดเป็นตัวอย่างการสื่อสารที่ไม่ใช้คำพูด?", options: ["อีเมล", "รายงานเป็นลายลักษณ์อักษร", "ภาษากาย", "การสนทนาทางโทรศัพท์"] },
      { question: "ควรจัดการความขัดแย้งในที่ทำงานอย่างไร?", options: ["พูดคุยกันด้วยความเคารพ", "หลีกเลี่ยงทุกคน", "กล่าวโทษเพื่อนร่วมงาน", "ปฏิเสธที่จะรับฟัง"] },
    ],
  },
  3: {
    title: "การจัดการโครงการแบบ Agile",
    questions: [
      { question: "หลักการสำคัญของ Agile คืออะไร?", options: ["หลีกเลี่ยงข้อเสนอแนะ", "ตอบสนองต่อการเปลี่ยนแปลง", "ไม่ทดสอบซอฟต์แวร์เลย", "ทำงานโดยไม่ร่วมมือกัน"] },
      { question: "Sprint ใน Scrum คืออะไร?", options: ["ช่วงเวลาทำงานที่กำหนดระยะเวลาแน่นอน", "ภาษาโปรแกรม", "ระบบฐานข้อมูล", "เฟรมเวิร์กสำหรับทดสอบ"] },
      { question: "ใครรับผิดชอบจัดลำดับรายการ Product Backlog?", options: ["Scrum Master", "Product Owner", "ฝ่ายบริการลูกค้า", "ผู้ดูแลระบบ"] },
      { question: "Daily Scrum มีจุดประสงค์อะไร?", options: ["ใช้แทน Sprint Planning", "อนุมัติเงินเดือนพนักงาน", "ตรวจสอบความคืบหน้าและปรับแผน", "เผยแพร่ผลิตภัณฑ์ขั้นสุดท้าย"] },
      { question: "Product Backlog คืออะไร?", options: ["รายการงานที่จำเป็นต่อผลิตภัณฑ์ซึ่งจัดลำดับไว้", "รายชื่อรหัสผ่านพนักงาน", "ข้อมูลสำรองฐานข้อมูล", "ชุดใบแจ้งหนี้ที่ดำเนินการแล้ว"] },
    ],
  },
};

const PASS_SCORE = 70;

export default function QuizPage() {
  const { text, language } = useLanguage();
  const tr = (th: string, en: string) => text({ th, en });
  const searchParams = useSearchParams();
  const courseId = Number(searchParams.get("courseId"));

  const course = quizCourses.find((item) => item.id === courseId);
  const thaiCourse = thaiQuiz[courseId];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [canTakeQuiz, setCanTakeQuiz] = useState(false);
  const [checkingAccess, setCheckingAccess] = useState(true);

useEffect(() => {
  setCheckingAccess(true);
  setCanTakeQuiz(false);

  const lessonCounts: Record<number, number> = {
    1: 5,
    2: 4,
    3: 5,
  };

  const totalLessons = lessonCounts[courseId] ?? 0;

  const completedRaw = localStorage.getItem(
    `1moby-lessons-completed-${courseId}`
  );

  let completedLessons = 0;

  if (completedRaw) {
    try {
      const parsed: unknown = JSON.parse(completedRaw);

      if (Array.isArray(parsed)) {
        const validLessons = parsed.filter(
          (lesson): lesson is number =>
            typeof lesson === "number" &&
            Number.isInteger(lesson) &&
            lesson >= 1 &&
            lesson <= totalLessons
        );

        completedLessons = new Set(validLessons).size;
      }
    } catch {
      completedLessons = 0;
    }
  }

  setCanTakeQuiz(
    totalLessons > 0 && completedLessons === totalLessons
  );

  setCheckingAccess(false);
}, [courseId]);

  if (!course) {
    return (
      <div className="quiz-card">
        <h1>{tr("ไม่พบแบบทดสอบ", "Quiz Not Found")}</h1>
        <p>{tr("ไม่พบแบบทดสอบของหลักสูตรที่เลือก", "No quiz was found for the selected course.")}</p>

        <Link href="/employee/my-learning">
          ← {tr("กลับไปหน้าการเรียนของฉัน", "Back to My Learning")}
        </Link>
      </div>
    );
  }
if (checkingAccess) {
  return (
    <div style={{ padding: 30 }}>
      <h2>{tr("กำลังตรวจสอบความคืบหน้าของหลักสูตร...", "Checking course progress...")}</h2>
    </div>
  );
}

if (!canTakeQuiz) {
  return (
    <div
      style={{
        maxWidth: 700,
        margin: "40px auto",
        padding: 32,
        background: "#ffffff",
        border: "1px solid #e2e8f0",
        borderRadius: 16,
        textAlign: "center",
      }}
    >
      <div style={{ fontSize: 48, marginBottom: 16 }}>
        🔒
      </div>

      <h1>{tr("แบบทดสอบยังไม่ปลดล็อก", "Quiz Locked")}</h1>

      <p
        style={{
          color: "#64748b",
          marginBottom: 24,
          lineHeight: 1.7,
        }}
      >
        {tr("คุณต้องเรียนให้ครบทุกบทก่อนจึงจะทำแบบทดสอบได้", "You must complete all course lessons before taking the Quiz.")}
      </p>

      <Link
        href={`/employee/my-learning/course-detail?courseId=${courseId}`}
        style={{
          display: "inline-block",
          padding: "12px 20px",
          background: "#006bff",
          color: "#ffffff",
          borderRadius: 8,
          textDecoration: "none",
        }}
      >
        {tr("กลับไปหน้าหลักสูตร", "Back to Course")}
      </Link>
    </div>
  );
}
  const questions = course.questions;
  const currentQuestion = questions[currentIndex];

  const answeredCount = questions.filter(
    (question) => answers[question.id] !== undefined
  ).length;

  const correctCount = questions.filter(
    (question) =>
      answers[question.id] === question.correctAnswer
  ).length;

  const score = Math.round(
    (correctCount / questions.length) * 100
  );

  const passed = score >= PASS_SCORE;

  function selectAnswer(optionIndex: number) {
    if (submitted) return;

    setAnswers((previous) => ({
      ...previous,
      [currentQuestion.id]: optionIndex,
    }));
  }

  function submitQuiz() {
    if (!canTakeQuiz || checkingAccess) return;
    
    if (answeredCount !== questions.length) {
      alert(tr("กรุณาตอบคำถามให้ครบทุกข้อก่อนส่งแบบทดสอบ", "Please answer all questions before submitting."));
      return;
    }

    setSubmitted(true);
  }

  function retakeQuiz() {
    setAnswers({});
    setCurrentIndex(0);
    setSubmitted(false);
  }

  return (
    <div className="quiz-page">
      <div className="quiz-breadcrumb">
        <Link href="/employee/my-learning">
          {tr("การเรียนของฉัน", "My Learning")}
        </Link>

        <span> / </span>

        <Link
          href={`/employee/my-learning/course-detail?courseId=${course.id}`}
        >
          {tr("รายละเอียดหลักสูตร", "Course Detail")}
        </Link>

        <span> / {tr("แบบทดสอบ", "Quiz")}</span>
      </div>

      <div className="quiz-header">
        <div>
          <span className="quiz-label">{tr("แบบทดสอบประจำหลักสูตร", "COURSE QUIZ")}</span>
          <h1>{language === "th" ? thaiCourse?.title ?? course.title : course.title}</h1>
          <p>{tr("ทดสอบความรู้ที่ได้จากหลักสูตรนี้", "Test your knowledge from this course.")}</p>
        </div>

        <div className="quiz-counter">
          <strong>
            {answeredCount}/{questions.length}
          </strong>
          <span>{tr("ข้อที่ตอบแล้ว", "Questions Answered")}</span>
        </div>
      </div>

      {!submitted ? (
        <div className="quiz-layout">
          <main className="quiz-card">
            <div className="quiz-question-top">
              <span>
                {tr("ข้อ", "Question")} {currentIndex + 1} {tr("จาก", "of")} {questions.length}
              </span>
              <span>{tr("เลือกคำตอบเดียว", "Single Choice")}</span>
            </div>

            <div className="quiz-progress">
              <div
                style={{
                  width: `${
                    (answeredCount / questions.length) * 100
                  }%`,
                }}
              />
            </div>

            <h2>{language === "th" ? thaiCourse?.questions[currentIndex]?.question ?? currentQuestion.question : currentQuestion.question}</h2>

            <div className="quiz-options">
              {currentQuestion.options.map((option, index) => {
                const selected =
                  answers[currentQuestion.id] === index;

                return (
                  <button
                    key={index}
                    type="button"
                    className={`quiz-option ${
                      selected ? "selected" : ""
                    }`}
                    onClick={() => selectAnswer(index)}
                  >
                    <span className="option-letter">
                      {String.fromCharCode(65 + index)}
                    </span>

                    <span>{language === "th" ? thaiCourse?.questions[currentIndex]?.options[index] ?? option : option}</span>
                  </button>
                );
              })}
            </div>

            <div className="quiz-navigation">
              <button
                type="button"
                className="quiz-button secondary"
                disabled={currentIndex === 0}
                onClick={() =>
                  setCurrentIndex((index) => index - 1)
                }
              >
                ← {tr("ก่อนหน้า", "Previous")}
              </button>

              {currentIndex < questions.length - 1 ? (
                <button
                  type="button"
                  className="quiz-button primary"
                  onClick={() =>
                    setCurrentIndex((index) => index + 1)
                  }
                >
                  {tr("ข้อถัดไป", "Next Question")} →
                </button>
              ) : (
                <button
                  type="button"
                  className="quiz-button success"
                  onClick={submitQuiz}
                >
                  {tr("ส่งแบบทดสอบ", "Submit Quiz")}
                </button>
              )}
            </div>
          </main>

          <aside className="quiz-card">
            <h2>{tr("เลือกข้อคำถาม", "Question Navigator")}</h2>

            <p>
              {tr("เลือกข้อคำถามเพื่อกลับไปตรวจสอบคำตอบ", "Select a question to review your answers.")}
            </p>

            <div className="quiz-number-grid">
              {questions.map((question, index) => (
                <button
                  key={question.id}
                  type="button"
                  className={`quiz-number ${
                    index === currentIndex ? "active" : ""
                  } ${
                    answers[question.id] !== undefined
                      ? "answered"
                      : ""
                  }`}
                  onClick={() => setCurrentIndex(index)}
                >
                  {index + 1}
                </button>
              ))}
            </div>

            <div className="quiz-info">
              <strong>{tr("คะแนนผ่านเกณฑ์", "Passing Score")}</strong>
              <span>{PASS_SCORE}%</span>
            </div>

            <div className="quiz-info">
              <strong>{tr("ตอบแล้ว", "Answered")}</strong>
              <span>
                {answeredCount}/{questions.length}
              </span>
            </div>
          </aside>
        </div>
      ) : (
        <div className="quiz-result quiz-card">
          <div className="result-icon">
            {passed ? "✓" : "!"}
          </div>

          <h2>
            {passed ? tr("ผ่านแบบทดสอบ!", "Quiz Passed!") : tr("ไม่ผ่านแบบทดสอบ", "Quiz Not Passed")}
          </h2>

          <div className="result-score">{score}%</div>

          <p>
            {tr("คุณตอบถูก", "You answered")} {correctCount} {tr("จาก", "out of")} {questions.length} {tr("ข้อ", "questions correctly.")}
          </p>

          <div
            className={`result-status ${
              passed ? "passed" : "failed"
            }`}
          >
            {passed ? tr("ผ่าน", "PASS") : tr("ไม่ผ่าน", "FAIL")}
          </div>

          <div className="result-actions">
            <button
              type="button"
              className="quiz-button secondary"
              onClick={retakeQuiz}
            >
              {tr("ทำแบบทดสอบอีกครั้ง", "Retake Quiz")}
            </button>

            <Link
              className="quiz-button primary"
              href={`/employee/my-learning/course-detail?courseId=${course.id}`}
            >
              {tr("กลับไปหน้าหลักสูตร", "Back to Course")}
            </Link>
          </div>
        </div>
      )}

      <style jsx global>{`
        .quiz-page {
          padding: 16px 0 40px;
        }

        .quiz-breadcrumb {
          display: flex;
          gap: 10px;
          margin-bottom: 24px;
          color: #64748b;
          font-size: 14px;
        }

        .quiz-breadcrumb a {
          color: #006bff;
          text-decoration: none;
        }

        .quiz-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 20px;
          background: white;
          padding: 28px;
          border-radius: 16px;
          border: 1px solid #e2e8f0;
          margin-bottom: 24px;
        }

        .quiz-label {
          color: #006bff;
          font-size: 12px;
          font-weight: 700;
        }

        .quiz-header h1 {
          margin: 10px 0;
          font-size: 26px;
        }

        .quiz-header p {
          color: #64748b;
        }

        .quiz-counter {
          text-align: center;
          min-width: 130px;
        }

        .quiz-counter strong {
          display: block;
          font-size: 28px;
        }

        .quiz-counter span {
          color: #64748b;
          font-size: 12px;
        }

        .quiz-layout {
          display: grid;
          grid-template-columns: minmax(0, 1fr) 280px;
          gap: 24px;
        }

        .quiz-card {
          background: white;
          padding: 28px;
          border: 1px solid #e2e8f0;
          border-radius: 16px;
        }

        .quiz-question-top {
          display: flex;
          justify-content: space-between;
          color: #64748b;
          font-size: 13px;
        }

        .quiz-progress {
          height: 8px;
          background: #e2e8f0;
          border-radius: 10px;
          overflow: hidden;
          margin: 18px 0 30px;
        }

        .quiz-progress div {
          height: 100%;
          background: #006bff;
        }

        .quiz-card h2 {
          font-size: 21px;
          margin-bottom: 24px;
        }

        .quiz-options {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .quiz-option {
          display: flex;
          align-items: center;
          gap: 14px;
          width: 100%;
          text-align: left;
          padding: 16px;
          background: white;
          color: #17243b;
          border: 1px solid #e2e8f0;
          border-radius: 10px;
          cursor: pointer;
          font: inherit;
        }

        .quiz-option:hover {
          border-color: #006bff;
        }

        .quiz-option.selected {
          background: #eff6ff;
          border-color: #006bff;
        }

        .option-letter {
          display: flex;
          justify-content: center;
          align-items: center;
          width: 32px;
          height: 32px;
          flex-shrink: 0;
          background: #e2e8f0;
          border-radius: 8px;
          font-weight: 700;
        }

        .quiz-option.selected .option-letter {
          background: #006bff;
          color: white;
        }

        .quiz-navigation {
          display: flex;
          justify-content: space-between;
          gap: 12px;
          margin-top: 32px;
        }

        .quiz-button {
          display: inline-block;
          padding: 12px 20px;
          border: none;
          border-radius: 8px;
          cursor: pointer;
          font-size: 14px;
          font-weight: 600;
          text-decoration: none;
          text-align: center;
        }

        .quiz-button.primary {
          background: #006bff;
          color: white;
        }

        .quiz-button.secondary {
          background: #eff6ff;
          color: #006bff;
        }

        .quiz-button.success {
          background: #16a34a;
          color: white;
        }

        .quiz-button:disabled {
          opacity: 0.4;
          cursor: not-allowed;
        }

        .quiz-number-grid {
          display: grid;
          grid-template-columns: repeat(5, 1fr);
          gap: 8px;
          margin: 24px 0;
        }

        .quiz-number {
          padding: 12px 0;
          border: 1px solid #e2e8f0;
          background: white;
          border-radius: 8px;
          cursor: pointer;
        }

        .quiz-number.answered {
          background: #dcfce7;
          border-color: #86efac;
        }

        .quiz-number.active {
          background: #006bff;
          color: white;
          border-color: #006bff;
        }

        .quiz-info {
          display: flex;
          justify-content: space-between;
          padding: 14px 0;
          border-bottom: 1px solid #e2e8f0;
          font-size: 14px;
        }

        .quiz-result {
          max-width: 650px;
          margin: 0 auto;
          text-align: center;
        }

        .result-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 70px;
          height: 70px;
          margin: 0 auto 20px;
          background: #eff6ff;
          color: #006bff;
          border-radius: 50%;
          font-size: 32px;
        }

        .result-score {
          font-size: 54px;
          font-weight: 800;
          color: #006bff;
          margin: 20px 0;
        }

        .result-status {
          display: inline-block;
          padding: 10px 28px;
          border-radius: 30px;
          font-weight: 700;
          margin: 12px 0 28px;
        }

        .result-status.passed {
          background: #dcfce7;
          color: #15803d;
        }

        .result-status.failed {
          background: #fee2e2;
          color: #b91c1c;
        }

        .result-actions {
          display: flex;
          justify-content: center;
          gap: 12px;
          flex-wrap: wrap;
        }

        @media (max-width: 900px) {
          .quiz-layout {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 650px) {
          .quiz-header {
            flex-direction: column;
            align-items: stretch;
          }

          .quiz-navigation {
            flex-wrap: wrap;
          }
        }
      `}</style>
    </div>
  );
}