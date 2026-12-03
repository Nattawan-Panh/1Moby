"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Trophy, Zap } from "lucide-react";
import { gradeQuiz, takeTest } from "@/app/me/actions";

type Q = { id: string; text: string; options: string[] };
const READ_S = 15;
const ANSWER_S = 20;

/** Kahoot-style in-lesson quiz: 15s reading phase, then timed answer; 1 attempt; points by speed. */
export function QuizRunner({ courseId, lessonId, questions, nextHref, lang }: { courseId: string; lessonId: string; questions: Q[]; nextHref?: string; lang: "th" | "en" }) {
  const t = (th: string, en: string) => (lang === "th" ? th : en);
  const router = useRouter();
  const [stage, setStage] = useState<"intro" | "read" | "answer" | "reveal" | "done">("intro");
  const [i, setI] = useState(0);
  const [left, setLeft] = useState(READ_S);
  const [answers, setAnswers] = useState<{ questionId: string; choice: number; ms: number }[]>([]);
  const [result, setResult] = useState<{ score: number | null; points: number | null; graded: { correct: boolean; correctIndex: number }[] } | null>(null);
  const [pending, start] = useTransition();
  const startedAt = useRef(0);
  const [picked, setPicked] = useState<number | null>(null);

  useEffect(() => {
    if (stage !== "read" && stage !== "answer") return;
    const timer = setInterval(() => setLeft((l) => Math.max(0, l - 0.2)), 200);
    return () => clearInterval(timer);
  }, [stage, i]);

  useEffect(() => {
    if (left > 0) return;
    if (stage === "read") { setStage("answer"); setLeft(ANSWER_S); startedAt.current = Date.now(); }
    else if (stage === "answer") choose(-1);
  }, [left]); // eslint-disable-line react-hooks/exhaustive-deps

  function choose(choice: number) {
    if (stage !== "answer") return;
    const a = { questionId: questions[i].id, choice, ms: Date.now() - startedAt.current };
    const all = [...answers, a];
    setAnswers(all);
    setPicked(choice);
    setStage("reveal");
    setTimeout(() => {
      setPicked(null);
      if (i + 1 < questions.length) { setI(i + 1); setStage("read"); setLeft(READ_S); }
      else {
        setStage("done");
        start(async () => {
          const r = await gradeQuiz({ courseId, lessonId, answers: all });
          setResult({ score: r.score, points: r.points, graded: r.graded });
        });
      }
    }, 700);
  }

  if (!questions.length) return null;
  if (stage === "intro") return (
    <div className="quiz center">
      <Zap size={34} color="#FFA400" />
      <div className="q">{t("Quiz ท้ายบทเรียน", "Lesson Quiz")} · {questions.length} {t("ข้อ", "questions")}</div>
      <p style={{ opacity: 0.85 }}>{t(`อ่านโจทย์ ${READ_S} วินาที แล้วตอบภายใน ${ANSWER_S} วินาที · ทำได้ 1 ครั้ง · ตอบเร็วได้แต้มมากกว่า (8/6/5/4) +10 ถ้าถูกหมด`, `Read for ${READ_S}s, then answer within ${ANSWER_S}s · 1 attempt · faster = more points (8/6/5/4), +10 if all correct`)}</p>
      <button className="btn btn-orange mt16" onClick={() => { setStage("read"); setLeft(READ_S); }}>{t("เริ่ม Quiz", "Start Quiz")}</button>
    </div>
  );
  if (stage === "done") return (
    <div className="quiz center">
      <Trophy size={40} color="#FFA400" />
      {pending || !result ? <div className="q">{t("กำลังตรวจคำตอบ…", "Grading…")}</div> : (
        <>
          <div className="q">{t("ได้", "Score")} {result.score}/{questions.length} · +{result.points ?? 0} pts</div>
          <div className="row" style={{ justifyContent: "center" }}>
            {result.graded.map((g, k) => <span key={k} className="badge" style={{ background: g.correct ? "#26890c" : "#e21b3c", color: "#fff" }}>{k + 1}</span>)}
          </div>
          <div className="row mt16" style={{ justifyContent: "center" }}>
            <button className="btn btn-outline" style={{ background: "transparent", color: "#fff" }} onClick={() => router.refresh()}>{t("ปิด", "Close")}</button>
            {nextHref && <a href={nextHref} className="btn btn-orange">{t("ไปต่อ", "Continue")} →</a>}
          </div>
        </>
      )}
    </div>
  );
  const q = questions[i];
  const total = stage === "read" ? READ_S : ANSWER_S;
  return (
    <div className="quiz">
      <div className="row between small" style={{ opacity: 0.85 }}><span>{t("ข้อ", "Question")} {i + 1}/{questions.length}</span><span>{stage === "read" ? t("อ่านโจทย์", "Read") : t("ตอบเลย!", "Answer!")} · {Math.ceil(left)}s</span></div>
      <div className="timer mt8"><i style={{ width: `${(left / total) * 100}%`, background: stage === "read" ? "#8ab4ff" : undefined }} /></div>
      <div className="q">{q.text}</div>
      <div className="opts">
        {q.options.map((o, k) => (
          <button key={k} className={`opt ${stage === "read" ? "dim" : ""} ${picked !== null && picked !== k ? "dim" : ""} ${picked === k ? "right" : ""}`}
            disabled={stage !== "answer"} onClick={() => choose(k)}>{["▲", "◆", "●", "■"][k]} &nbsp;{o}</button>
        ))}
      </div>
    </div>
  );
}

/** Pre-test / Post-test runner (no timer, submit all). */
export function TestRunner({ courseId, type, questions, lang }: { courseId: string; type: "PRE" | "POST"; questions: Q[]; lang: "th" | "en" }) {
  const t = (th: string, en: string) => (lang === "th" ? th : en);
  const router = useRouter();
  const [ans, setAns] = useState<Record<string, number>>({});
  const [res, setRes] = useState<Awaited<ReturnType<typeof takeTest>> | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const [pending, start] = useTransition();
  if (res) return (
    <div className="card center stack" style={{ alignItems: "center", padding: 36 }}>
      <Trophy size={44} color={res.passed ? "#FFA400" : "#9aa3b2"} />
      <h2 style={{ fontSize: 26 }}>{res.pct}%</h2>
      {type === "PRE" ? <p>{t("บันทึกคะแนน Pre-test แล้ว เริ่มเรียนได้เลย", "Pre-test recorded. You can start learning now.")}</p>
        : res.passed ? <p><b style={{ color: "var(--green)" }}>{t("ผ่าน!", "Passed!")}</b> +{res.points} pts · {t("ออกใบประกาศแล้ว", "Certificate issued")}</p>
        : res.locked ? <p style={{ color: "var(--red)" }}>{t("ไม่ผ่านครบ 3 ครั้ง — คอร์สถูกล็อกและแจ้งหัวหน้าแล้ว", "Failed 3 times — course locked and your manager notified.")}</p>
        : <p>{t(`ยังไม่ผ่าน (ครั้งที่ ${res.attemptNo}/3) ทบทวนบทเรียนแล้วลองใหม่`, `Not passed (attempt ${res.attemptNo}/3). Review the lessons and try again.`)}</p>}
      <div className="row">
        <a href={`/me/learning/course/${courseId}`} className="btn btn-outline">{t("กลับไปที่คอร์ส", "Back to course")}</a>
        {res.certificateCode && <a href={`/me/learning/certificate/${courseId}`} className="btn btn-primary">{t("ดูใบประกาศ", "View certificate")}</a>}
      </div>
    </div>
  );
  const answered = Object.keys(ans).length;
  return (
    <div className="stack">
      {questions.map((q, i) => (
        <div key={q.id} className="card">
          <b>{i + 1}. {q.text}</b>
          <div className="stack mt12" style={{ gap: 8 }}>
            {q.options.map((o, k) => (
              <label key={k} className="list-item" style={{ cursor: "pointer", borderColor: ans[q.id] === k ? "var(--primary)" : undefined, background: ans[q.id] === k ? "var(--primary-50)" : undefined }}>
                <input type="radio" name={q.id} checked={ans[q.id] === k} onChange={() => setAns({ ...ans, [q.id]: k })} /> <span className="small">{o}</span>
              </label>
            ))}
          </div>
        </div>
      ))}
      {err && <div className="alert alert-error">{err}</div>}
      <div className="row end">
        <span className="muted small">{answered}/{questions.length}</span>
        <button className="btn btn-primary" disabled={pending || answered < questions.length}
          onClick={() => start(async () => { try { setRes(await takeTest({ courseId, type, answers: ans })); router.refresh(); } catch (e) { setErr(String((e as Error).message)); } })}>
          {pending ? "…" : t("ส่งคำตอบ", "Submit answers")}
        </button>
      </div>
    </div>
  );
}
