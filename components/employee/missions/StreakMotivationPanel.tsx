import type { TextFunction } from "./missionsTypes";

type StreakMotivationPanelProps = {
  text: TextFunction;
};

const streakDays = ["✓", "✓", "✓", "✓", "✓", "✓", "7"];

export default function StreakMotivationPanel({ text }: StreakMotivationPanelProps) {
  return (
    <section className="card missions-side-card missions-streak-card">
      <div className="missions-side-header">
        <h2>🔥 {text({ th: "Streak & Motivation", en: "Streak & Motivation" })}</h2>
      </div>

      <div className="missions-streak-visual">
        <strong>7</strong>
        <span>Day Streak</span>
      </div>

      <div className="missions-streak-text">
        <strong>{text({ th: "ทำได้ดีมาก! 🔥", en: "Great job! 🔥" })}</strong>
        <p>
          {text({
            th: "เรียนรู้อย่างต่อเนื่องและรักษา streak ของคุณไว้",
            en: "Keep learning and keep your streak alive!",
          })}
        </p>
      </div>

      <div className="missions-streak-days">
        {streakDays.map((day, index) => (
          <span key={`${day}-${index}`}>{day}</span>
        ))}
      </div>

      <blockquote>
        {text({
          th: "ก้าวเล็ก ๆ ทุกวัน นำไปสู่ความสำเร็จที่ยิ่งใหญ่",
          en: "Small steps every day lead to big achievements.",
        })}
      </blockquote>
    </section>
  );
}
