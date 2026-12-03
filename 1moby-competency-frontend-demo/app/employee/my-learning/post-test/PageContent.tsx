"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { useLanguage } from "@/providers/LanguageProvider";

type Question = {
  question: string;
  questionTh: string;
  options: string[];
  optionsTh: string[];
  answer: number;
};

type CourseQuiz = {
  id: number;
  title: string;
  questions: Question[];
};

const PASS_SCORE = 70;

const courseQuizzes: CourseQuiz[] = [
  {
    id: 1,
    title: "Software Engineering Fundamentals",
    questions: [
      {
        question: "What is the main purpose of software engineering?",
        questionTh: "จุดประสงค์หลักของวิศวกรรมซอฟต์แวร์คืออะไร?",
        options: [
          "To develop reliable and maintainable software",
          "To design computer hardware",
          "To create advertisements",
          "To replace all manual work",
        ],
        optionsTh: [
          "พัฒนาซอฟต์แวร์ที่เชื่อถือได้และบำรุงรักษาง่าย",
          "ออกแบบฮาร์ดแวร์คอมพิวเตอร์",
          "สร้างโฆษณา",
          "แทนที่งานที่ทำด้วยมือทั้งหมด",
        ],
        answer: 0,
      },
      {
        question: "What does SDLC stand for?",
        questionTh: "SDLC ย่อมาจากอะไร?",
        options: [
          "Software Design Learning Course",
          "Software Development Life Cycle",
          "System Data Logic Control",
          "Software Digital Learning Center",
        ],
        optionsTh: [
          "หลักสูตรการเรียนรู้การออกแบบซอฟต์แวร์",
          "วงจรชีวิตการพัฒนาซอฟต์แวร์",
          "การควบคุมตรรกะข้อมูลระบบ",
          "ศูนย์การเรียนรู้ดิจิทัลซอฟต์แวร์",
        ],
        answer: 1,
      },
      {
        question: "Why is requirements analysis important?",
        questionTh: "เหตุใดการวิเคราะห์ความต้องการจึงสำคัญ?",
        options: [
          "To choose office equipment",
          "To avoid testing",
          "To understand user and system needs",
          "To reduce communication",
        ],
        optionsTh: [
          "เพื่อเลือกอุปกรณ์สำนักงาน",
          "เพื่อหลีกเลี่ยงการทดสอบ",
          "เพื่อเข้าใจความต้องการของผู้ใช้และระบบ",
          "เพื่อลดการสื่อสาร",
        ],
        answer: 2,
      },
      {
        question: "Which principle helps make software easier to maintain?",
        questionTh: "หลักการใดช่วยให้ซอฟต์แวร์ดูแลรักษาง่ายขึ้น?",
        options: [
          "Writing all code in one file",
          "Avoiding documentation",
          "Ignoring code quality",
          "Modular design",
        ],
        optionsTh: [
          "เขียนโค้ดทั้งหมดไว้ในไฟล์เดียว",
          "ไม่จัดทำเอกสาร",
          "ไม่สนใจคุณภาพโค้ด",
          "ออกแบบเป็นโมดูล",
        ],
        answer: 3,
      },
      {
        question: "What is the purpose of software testing?",
        questionTh: "จุดประสงค์ของการทดสอบซอฟต์แวร์คืออะไร?",
        options: [
          "To identify defects and verify requirements",
          "To remove all project planning",
          "To replace developers",
          "To avoid user feedback",
        ],
        optionsTh: [
          "ค้นหาข้อบกพร่องและตรวจสอบความตรงตามความต้องการ",
          "ยกเลิกการวางแผนโครงการทั้งหมด",
          "แทนที่นักพัฒนา",
          "หลีกเลี่ยงความคิดเห็นจากผู้ใช้",
        ],
        answer: 0,
      },
    ],
  },
  {
    id: 2,
    title: "Effective Communication",
    questions: [
      {
        question: "What is the main goal of effective communication?",
        questionTh: "เป้าหมายหลักของการสื่อสารที่มีประสิทธิภาพคืออะไร?",
        options: [
          "To speak as much as possible",
          "To exchange information clearly and accurately",
          "To avoid feedback",
          "To control every conversation",
        ],
        optionsTh: [
          "พูดให้มากที่สุด",
          "แลกเปลี่ยนข้อมูลอย่างชัดเจนและถูกต้อง",
          "หลีกเลี่ยงข้อเสนอแนะ",
          "ควบคุมทุกบทสนทนา",
        ],
        answer: 1,
      },
      {
        question: "Which behavior demonstrates active listening?",
        questionTh: "พฤติกรรมใดแสดงถึงการฟังอย่างตั้งใจ?",
        options: [
          "Interrupting the speaker",
          "Checking your phone",
          "Paying attention and asking clarifying questions",
          "Changing the subject",
        ],
        optionsTh: [
          "พูดแทรกผู้พูด",
          "ดูโทรศัพท์ระหว่างฟัง",
          "ตั้งใจฟังและถามเพื่อให้เข้าใจชัดเจน",
          "เปลี่ยนหัวข้อสนทนา",
        ],
        answer: 2,
      },
      {
        question: "What helps improve communication within a team?",
        questionTh: "สิ่งใดช่วยปรับปรุงการสื่อสารภายในทีม?",
        options: [
          "Clear expectations and regular feedback",
          "Keeping information secret",
          "Avoiding team discussions",
          "Ignoring different opinions",
        ],
        optionsTh: [
          "กำหนดความคาดหวังชัดเจนและให้ข้อเสนอแนะสม่ำเสมอ",
          "เก็บข้อมูลเป็นความลับ",
          "หลีกเลี่ยงการพูดคุยในทีม",
          "เพิกเฉยต่อความคิดเห็นที่แตกต่าง",
        ],
        answer: 0,
      },
      {
        question: "How should workplace conflicts be handled?",
        questionTh: "ควรจัดการความขัดแย้งในที่ทำงานอย่างไร?",
        options: [
          "By blaming others",
          "By avoiding the problem forever",
          "By spreading rumors",
          "By discussing issues respectfully and finding solutions",
        ],
        optionsTh: [
          "กล่าวโทษผู้อื่น",
          "หลีกเลี่ยงปัญหาตลอดไป",
          "ปล่อยข่าวลือ",
          "พูดคุยปัญหาอย่างเคารพและหาทางแก้ไข",
        ],
        answer: 3,
      },
      {
        question: "Why is feedback important in communication?",
        questionTh: "เหตุใดข้อเสนอแนะจึงสำคัญต่อการสื่อสาร?",
        options: [
          "It makes communication unnecessary",
          "It helps confirm understanding and improve performance",
          "It prevents teamwork",
          "It replaces active listening",
        ],
        optionsTh: [
          "ทำให้ไม่จำเป็นต้องสื่อสาร",
          "ช่วยยืนยันความเข้าใจและปรับปรุงการทำงาน",
          "ขัดขวางการทำงานเป็นทีม",
          "ใช้แทนการฟังอย่างตั้งใจ",
        ],
        answer: 1,
      },
    ],
  },
  {
    id: 3,
    title: "Agile Project Management",
    questions: [
      {
        question: "What is a key principle of Agile project management?",
        questionTh: "หลักการสำคัญของการจัดการโครงการแบบ Agile คืออะไร?",
        options: [
          "Avoiding customer feedback",
          "Following a fixed plan without changes",
          "Responding to change",
          "Completing all work before testing",
        ],
        optionsTh: [
          "หลีกเลี่ยงความคิดเห็นจากลูกค้า",
          "ทำตามแผนตายตัวโดยไม่เปลี่ยนแปลง",
          "ตอบสนองต่อการเปลี่ยนแปลง",
          "ทำงานทั้งหมดให้เสร็จก่อนทดสอบ",
        ],
        answer: 2,
      },
      {
        question: "What is a Sprint in Scrum?",
        questionTh: "Sprint ใน Scrum คืออะไร?",
        options: [
          "A fixed period for completing selected work",
          "A yearly company meeting",
          "A software license",
          "A project cancellation process",
        ],
        optionsTh: [
          "ช่วงเวลาที่กำหนดไว้สำหรับทำงานที่เลือกให้เสร็จ",
          "การประชุมประจำปีของบริษัท",
          "ใบอนุญาตซอฟต์แวร์",
          "กระบวนการยกเลิกโครงการ",
        ],
        answer: 0,
      },
      {
        question: "Who is responsible for prioritizing the Product Backlog?",
        questionTh: "ใครรับผิดชอบการจัดลำดับความสำคัญของ Product Backlog?",
        options: [
          "Scrum Master",
          "Product Owner",
          "Customer Support",
          "Finance Manager",
        ],
        optionsTh: [
          "Scrum Master",
          "Product Owner",
          "ฝ่ายสนับสนุนลูกค้า",
          "ผู้จัดการฝ่ายการเงิน",
        ],
        answer: 1,
      },
      {
        question: "What is the purpose of a Daily Scrum?",
        questionTh: "Daily Scrum มีจุดประสงค์อะไร?",
        options: [
          "To assign annual salaries",
          "To replace Sprint Planning",
          "To write project contracts",
          "To inspect progress and coordinate upcoming work",
        ],
        optionsTh: [
          "กำหนดเงินเดือนประจำปี",
          "ใช้แทน Sprint Planning",
          "เขียนสัญญาโครงการ",
          "ตรวจสอบความคืบหน้าและประสานงานที่จะทำต่อไป",
        ],
        answer: 3,
      },
      {
        question: "Why is collaboration important in Agile teams?",
        questionTh: "เหตุใดการร่วมมือกันจึงสำคัญในทีม Agile?",
        options: [
          "It removes the need for planning",
          "It prevents changes",
          "It helps teams solve problems and deliver value",
          "It eliminates customer involvement",
        ],
        optionsTh: [
          "ทำให้ไม่ต้องวางแผน",
          "ป้องกันการเปลี่ยนแปลง",
          "ช่วยทีมแก้ปัญหาและส่งมอบคุณค่า",
          "ทำให้ลูกค้าไม่ต้องมีส่วนร่วม",
        ],
        answer: 2,
      },
    ],
  },
];

export default function PostTestPage() {
  const { text, language } = useLanguage();
  const searchParams = useSearchParams();
  const courseId = Number(searchParams.get("courseId"));

  const localizedCourseTitles: Record<number, { th: string; en: string }> = {
    1: { th: "พื้นฐานวิศวกรรมซอฟต์แวร์", en: "Software Engineering Fundamentals" },
    2: { th: "การสื่อสารอย่างมีประสิทธิภาพ", en: "Effective Communication" },
    3: { th: "การจัดการโครงการแบบ Agile", en: "Agile Project Management" },
  };
  const course = courseQuizzes.find(
    (item) => item.id === courseId
  );

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState<number | null>(null);
  const [canTakeTest, setCanTakeTest] = useState(false);
  const [checkingAccess, setCheckingAccess] = useState(true);

  useEffect(() => {
  setCurrentQuestion(0);
  setAnswers({});
  setSubmitted(false);
  setScore(null);
  setCheckingAccess(true);

  const lessonCounts: Record<number, number> = {
    1: 5,
    2: 4,
    3: 5,
  };

  const totalLessons = lessonCounts[courseId];

  if (!totalLessons) {
    setCanTakeTest(false);
    setCheckingAccess(false);
    return;
  }

  // ตรวจสอบว่ามีคะแนนสอบผ่านอยู่ก่อนแล้วหรือไม่
  const savedScore = localStorage.getItem(
    `1moby-post-test-${courseId}`
  );

  const previousScore =
    savedScore !== null && savedScore.trim() !== ""
      ? Number(savedScore)
      : null;

  const alreadyPassed =
    previousScore !== null &&
    Number.isFinite(previousScore) &&
    previousScore >= PASS_SCORE &&
    previousScore <= 100;

  // ตรวจสอบจำนวนบทเรียนที่เรียนจบ
  const completedRaw = localStorage.getItem(
    `1moby-lessons-completed-${courseId}`
  );

  let completedCount = 0;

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

        completedCount = new Set(validLessons).size;
      }
    } catch {
      completedCount = 0;
    }
  }

  // เรียนครบ หรือเคยสอบผ่านแล้ว จึงเข้าสอบได้
  setCanTakeTest(
    completedCount === totalLessons || alreadyPassed
  );

  setCheckingAccess(false);
}, [courseId]);

  if (!course) {
    return (
      <div style={{ padding: 30 }}>
        <h1>{text({ th: "ไม่พบแบบทดสอบหลังเรียน", en: "Post-test Not Found" })}</h1>
        <p>{text({ th: "ไม่พบข้อสอบของหลักสูตรนี้", en: "No post-test was found for this course." })}</p>
        <Link href="/employee/my-learning">
          ← {text({ th: "กลับไปหน้าการเรียนของฉัน", en: "Back to My Learning" })}
        </Link>
      </div>
    );
  }
if (checkingAccess) {
  return (
    <div style={{ padding: 30 }}>
      <h2>{text({ th: "กำลังตรวจสอบความก้าวหน้าการเรียน...", en: "Checking course progress..." })}</h2>
      <p>{text({ th: "กรุณารอสักครู่ระหว่างตรวจสอบความก้าวหน้าการเรียน", en: "Please wait while we verify your learning progress." })}</p>
    </div>
  );
}

if (!canTakeTest) {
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

      <h1>{text({ th: "แบบทดสอบหลังเรียนถูกล็อก", en: "Post-test Locked" })}</h1>

      <p
        style={{
          color: "#64748b",
          lineHeight: 1.7,
          marginBottom: 24,
        }}
      >
        {text({ th: "คุณต้องเรียนให้ครบทุกบทเรียนก่อนทำแบบทดสอบหลังเรียน", en: "You must complete all course lessons before taking the Post-test." })}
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
        {text({ th: "กลับไปที่หลักสูตร", en: "Back to Course" })}
      </Link>
    </div>
  );
}
  const totalQuestions = course.questions.length;
  const question = course.questions[currentQuestion];

  const answeredCount = Object.keys(answers).length;
  const allAnswered = answeredCount === totalQuestions;

  const passed = score !== null && score >= PASS_SCORE;

  const courseDetailUrl =
    `/employee/my-learning/course-detail?courseId=${course.id}`;

  const certificateUrl =
    `/employee/my-learning/certificate?courseId=${course.id}`;

  function selectAnswer(optionIndex: number) {
    if (submitted) return;

    setAnswers((previous) => ({
      ...previous,
      [currentQuestion]: optionIndex,
    }));
  }

  function submitTest() {
    if (!course || !canTakeTest || checkingAccess) return;
    
    if (!allAnswered) {
      alert(text({ th: "กรุณาตอบคำถามให้ครบทุกข้อก่อนส่งคำตอบ", en: "Please answer all questions before submitting." }));
      return;
    }

    const correctAnswers = course.questions.reduce(
      (total, item, index) =>
        total + (answers[index] === item.answer ? 1 : 0),
      0
    );

    const finalScore = Math.round(
      (correctAnswers / totalQuestions) * 100
    );

    setScore(finalScore);
    setSubmitted(true);

    const storageKey = `1moby-post-test-${course.id}`;

    // เก็บคะแนนที่ดีที่สุด เพื่อไม่ให้การสอบซ้ำ
    // ทำให้ใบ Certificate ที่เคยได้รับหายไป
    const previousValue = localStorage.getItem(storageKey);
    const previousScore =
      previousValue === null ? null : Number(previousValue);

    const bestScore =
      previousScore !== null &&
      Number.isFinite(previousScore)
        ? Math.max(previousScore, finalScore)
        : finalScore;

    localStorage.setItem(storageKey, String(bestScore));
  }

  function retryTest() {
    setCurrentQuestion(0);
    setAnswers({});
    setSubmitted(false);
    setScore(null);
  }

  return (
    <div className="post-test-page">
      <div className="post-test-breadcrumb">
        <Link href="/employee/my-learning">{text({ th: "การเรียนของฉัน", en: "My Learning" })}</Link>
        <span>/</span>
        <Link href={courseDetailUrl}>{text({ th: "รายละเอียดหลักสูตร", en: "Course Detail" })}</Link>
        <span>/</span>
        <span>{text({ th: "แบบทดสอบหลังเรียน", en: "Post-test" })}</span>
      </div>

      <div className="post-test-header">
        <span className="post-test-label">{text({ th: "การประเมินขั้นสุดท้าย", en: "Final Assessment" })}</span>

        <h1>{text({ th: "แบบทดสอบหลังเรียน", en: "Course Post-test" })}</h1>
        <h2>{text(localizedCourseTitles[course.id] ?? { th: course.title, en: course.title })}</h2>

        <p>
          {text({ th: "ทำแบบทดสอบเพื่อประเมินความรู้ของคุณ ต้องได้คะแนนอย่างน้อย", en: "Complete the assessment to test your knowledge. You need at least" })} {PASS_SCORE}% {text({ th: "จึงจะผ่าน", en: "to pass." })}
        </p>
      </div>

      {!submitted ? (
        <div className="post-test-layout">
          <main className="post-test-card">
            <div className="question-top">
              <span>
                {text({ th: "ข้อที่", en: "Question" })} {currentQuestion + 1} {text({ th: "จาก", en: "of" })} {totalQuestions}
              </span>
              <strong>
                {Math.round(
                  ((currentQuestion + 1) / totalQuestions) * 100
                )}
                %
              </strong>
            </div>

            <div className="question-progress">
              <div
                style={{
                  width: `${
                    ((currentQuestion + 1) / totalQuestions) * 100
                  }%`,
                }}
              />
            </div>

            <h2>{language === "th" ? question.questionTh : question.question}</h2>

            <div className="options-list">
              {question.options.map((option, index) => {
                const selected =
                  answers[currentQuestion] === index;

                return (
                  <button
                    type="button"
                    key={index}
                    className={`answer-option ${
                      selected ? "selected" : ""
                    }`}
                    onClick={() => selectAnswer(index)}
                  >
                    <span className="option-letter">
                      {String.fromCharCode(65 + index)}
                    </span>
                    <span>{language === "th" ? question.optionsTh[index] : option}</span>
                    {selected && <strong>✓</strong>}
                  </button>
                );
              })}
            </div>

            <div className="question-actions">
              <button
                type="button"
                className="secondary-button"
                disabled={currentQuestion === 0}
                onClick={() =>
                  setCurrentQuestion((previous) => previous - 1)
                }
              >
                ← {text({ th: "ข้อก่อนหน้า", en: "Previous" })}
              </button>

              {currentQuestion < totalQuestions - 1 ? (
                <button
                  type="button"
                  className="primary-button"
                  onClick={() =>
                    setCurrentQuestion((previous) => previous + 1)
                  }
                >
                  {text({ th: "ข้อถัดไป", en: "Next Question" })} →
                </button>
              ) : (
                <button
                  type="button"
                  className="primary-button"
                  disabled={!allAnswered}
                  onClick={submitTest}
                >
                  {text({ th: "ส่งแบบทดสอบ", en: "Submit Post-test" })}
                </button>
              )}
            </div>

            {!allAnswered && (
              <p className="answer-hint">
                {text({ th: "ตอบแล้ว", en: "Answered" })} {answeredCount} {text({ th: "จาก", en: "of" })} {totalQuestions} {text({ th: "ข้อ", en: "questions" })}
              </p>
            )}
          </main>

          <aside className="post-test-card">
            <h3>{text({ th: "เลือกข้อคำถาม", en: "Question Navigation" })}</h3>

            <div className="question-grid">
              {course.questions.map((_, index) => (
                <button
                  type="button"
                  key={index}
                  className={`question-number ${
                    currentQuestion === index ? "active" : ""
                  } ${
                    answers[index] !== undefined ? "answered" : ""
                  }`}
                  onClick={() => setCurrentQuestion(index)}
                >
                  {index + 1}
                </button>
              ))}
            </div>

            <div className="test-info">
              <p>
                {text({ th: "จำนวนคำถามทั้งหมด:", en: "Total Questions:" })} <strong>{totalQuestions}</strong>
              </p>
              <p>
                {text({ th: "คะแนนผ่าน:", en: "Passing Score:" })} <strong>{PASS_SCORE}%</strong>
              </p>
              <p>
                {text({ th: "ตอบแล้ว:", en: "Answered:" })} <strong>{answeredCount}</strong>
              </p>
            </div>
          </aside>
        </div>
      ) : (
        <div className="result-card">
          <div className="result-icon">
            {passed ? "🎉" : "📘"}
          </div>

          <h2>
            {passed ? text({ th: "ยินดีด้วย! คุณสอบผ่าน", en: "Congratulations! You Passed!" }) : text({ th: "เรียนรู้ต่อไปนะ!", en: "Keep Learning!" })}
          </h2>

          <p>{text({ th: "คะแนนแบบทดสอบหลังเรียนของคุณ", en: "Your Post-test Score" })}</p>

          <div
            className={`result-score ${
              passed ? "passed" : "failed"
            }`}
          >
            {score}%
          </div>

          <div
            className={`result-status ${
              passed ? "passed" : "failed"
            }`}
          >
            {passed ? text({ th: "ผ่าน", en: "PASS" }) : text({ th: "ไม่ผ่าน", en: "NOT PASSED" })}
          </div>

          <p>
            {text({ th: "คะแนนผ่าน:", en: "Passing Score:" })} {PASS_SCORE}%
          </p>

          <div className="result-actions">
            {passed ? (
              <Link
                href={certificateUrl}
                className="primary-button"
              >
                {text({ th: "ดูใบประกาศนียบัตร", en: "View Certificate" })} →
              </Link>
            ) : (
              <button
                type="button"
                className="primary-button"
                onClick={retryTest}
              >
                {text({ th: "ทำแบบทดสอบอีกครั้ง", en: "Retry Post-test" })}
              </button>
            )}

            <Link
              href={courseDetailUrl}
              className="secondary-link"
            >
              {text({ th: "กลับไปที่หลักสูตร", en: "Back to Course" })}
            </Link>

            <Link
              href="/employee/my-learning"
              className="secondary-link"
            >
              My Learning
            </Link>
          </div>
        </div>
      )}

      <style jsx global>{`
        .post-test-page {
          padding: 16px 0 40px;
          color: #172033;
        }

        .post-test-breadcrumb {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
          margin-bottom: 24px;
          font-size: 14px;
          color: #64748b;
        }

        .post-test-breadcrumb a {
          color: #006bff;
          text-decoration: none;
        }

        .post-test-header {
          background: #ffffff;
          padding: 30px;
          border: 1px solid #e2e8f0;
          border-radius: 16px;
          margin-bottom: 24px;
        }

        .post-test-label {
          display: inline-block;
          color: #006bff;
          font-size: 14px;
          font-weight: 700;
          margin-bottom: 10px;
        }

        .post-test-header h1 {
          margin: 0 0 10px;
          font-size: 30px;
        }

        .post-test-header h2 {
          margin: 0 0 14px;
          font-size: 20px;
          color: #334155;
        }

        .post-test-header p {
          color: #64748b;
          line-height: 1.7;
          margin: 0;
        }

        .post-test-layout {
          display: grid;
          grid-template-columns: minmax(0, 1fr) 300px;
          gap: 24px;
        }

        .post-test-card,
        .result-card {
          background: white;
          padding: 28px;
          border: 1px solid #e2e8f0;
          border-radius: 16px;
        }

        .question-top {
          display: flex;
          justify-content: space-between;
          color: #64748b;
          font-size: 14px;
          margin-bottom: 12px;
        }

        .question-progress {
          height: 8px;
          background: #e2e8f0;
          border-radius: 10px;
          overflow: hidden;
          margin-bottom: 30px;
        }

        .question-progress div {
          height: 100%;
          background: #006bff;
          border-radius: 10px;
        }

        .post-test-card h2 {
          font-size: 23px;
          margin: 0 0 26px;
          line-height: 1.5;
        }

        .options-list {
          display: flex;
          flex-direction: column;
          gap: 14px;
        }

        .answer-option {
          display: flex;
          align-items: center;
          gap: 14px;
          width: 100%;
          text-align: left;
          background: #ffffff;
          border: 1px solid #e2e8f0;
          border-radius: 12px;
          padding: 16px;
          font-size: 15px;
          color: #334155;
          cursor: pointer;
        }

        .answer-option:hover {
          border-color: #006bff;
        }

        .answer-option.selected {
          border-color: #006bff;
          background: #eff6ff;
        }

        .option-letter {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 34px;
          height: 34px;
          min-width: 34px;
          border-radius: 8px;
          background: #f1f5f9;
          font-weight: 700;
        }

        .answer-option.selected .option-letter {
          background: #006bff;
          color: white;
        }

        .answer-option strong {
          margin-left: auto;
          color: #006bff;
        }

        .question-actions {
          display: flex;
          justify-content: space-between;
          gap: 12px;
          margin-top: 30px;
        }

        .primary-button,
        .secondary-button,
        .secondary-link {
          display: inline-flex;
          justify-content: center;
          align-items: center;
          padding: 13px 20px;
          border-radius: 10px;
          font-weight: 600;
          font-size: 14px;
          text-decoration: none;
          cursor: pointer;
        }

        .primary-button {
          border: none;
          background: #006bff;
          color: white;
        }

        .primary-button:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }

        .secondary-button,
        .secondary-link {
          background: white;
          color: #334155;
          border: 1px solid #cbd5e1;
        }

        .secondary-button:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }

        .answer-hint {
          color: #64748b;
          font-size: 13px;
          margin-top: 18px;
        }

        .post-test-card h3 {
          margin: 0 0 20px;
          font-size: 18px;
        }

        .question-grid {
          display: grid;
          grid-template-columns: repeat(5, 1fr);
          gap: 8px;
        }

        .question-number {
          height: 42px;
          border: 1px solid #cbd5e1;
          background: #f8fafc;
          border-radius: 8px;
          cursor: pointer;
          font-weight: 600;
        }

        .question-number.answered {
          background: #dcfce7;
          border-color: #86efac;
          color: #15803d;
        }

        .question-number.active {
          background: #006bff;
          border-color: #006bff;
          color: white;
        }

        .test-info {
          border-top: 1px solid #e2e8f0;
          margin-top: 24px;
          padding-top: 14px;
        }

        .test-info p {
          display: flex;
          justify-content: space-between;
          gap: 10px;
          color: #64748b;
          font-size: 13px;
        }

        .test-info strong {
          color: #172033;
        }

        .result-card {
          max-width: 760px;
          margin: 0 auto;
          text-align: center;
        }

        .result-icon {
          font-size: 54px;
          margin-bottom: 12px;
        }

        .result-card h2 {
          font-size: 28px;
          margin: 0 0 14px;
        }

        .result-card p {
          color: #64748b;
        }

        .result-score {
          font-size: 60px;
          font-weight: 800;
          margin: 18px 0;
        }

        .result-score.passed {
          color: #16a34a;
        }

        .result-score.failed {
          color: #dc2626;
        }

        .result-status {
          display: inline-block;
          padding: 8px 20px;
          border-radius: 30px;
          font-weight: 700;
        }

        .result-status.passed {
          color: #15803d;
          background: #dcfce7;
        }

        .result-status.failed {
          color: #b91c1c;
          background: #fee2e2;
        }

        .result-actions {
          display: flex;
          justify-content: center;
          flex-wrap: wrap;
          gap: 12px;
          margin-top: 30px;
        }

        @media (max-width: 900px) {
          .post-test-layout {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 600px) {
          .post-test-header,
          .post-test-card,
          .result-card {
            padding: 20px;
          }

          .post-test-header h1 {
            font-size: 24px;
          }

          .question-actions {
            flex-direction: column;
          }

          .question-actions button {
            width: 100%;
          }
        }
      `}</style>
    </div>
  );
}