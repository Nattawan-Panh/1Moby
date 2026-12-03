"use client";

import Link from "next/link";
import { useTheme } from "@/providers/ThemeProvider";
import { useLanguage } from "@/providers/LanguageProvider";

export default function LoginPage() {
  const { theme, toggleTheme } = useTheme();
  const { language, toggleLanguage, text } = useLanguage();

  return (
    <main className="login-page">
      <section className="login-hero">
        <div>
          <div className="hero-pill">🚀 1Moby Learning & Competency Platform</div>
          <h1>{text({ th: "พัฒนาสมรรถนะ เรียนรู้ และเติบโตไปพร้อมกัน", en: "Assess, Learn, and Grow Together" })}</h1>
          <p>{text({ th: "ระบบ Competency Assessment, AI Gap Analysis, IDP Recommendation, LMS Learning, Missions, Points, Badges และ Rewards สำหรับองค์กร", en: "Competency assessment, AI gap analysis, IDP recommendation, LMS learning, missions, points, badges, and rewards for enterprise teams." })}</p>
          <div className="hero-grid">
            <div className="hero-card"><strong>AI Gap</strong><br />Smart analysis</div>
            <div className="hero-card"><strong>IDP</strong><br />Recommended plan</div>
            <div className="hero-card"><strong>LMS</strong><br />Self-enrollment</div>
          </div>
        </div>
        <div className="footer-note" style={{ color: "rgba(255,255,255,.72)" }}>© 2026 1Moby Demo</div>
      </section>

      <section className="login-panel">
        <div className="login-card">
          <div className="logo-row">
            <img src="/images/logo-1moby-blue.png" alt="1Moby" />
            <span>1Moby</span>
          </div>
          <h2>{text({ th: "เข้าสู่ระบบ", en: "Sign in" })}</h2>
          <p style={{ color: "var(--muted)", lineHeight: 1.7 }}>{text({ th: "เข้าสู่ระบบด้วยอีเมลองค์กรหรือ Microsoft SSO", en: "Use your corporate email or Microsoft SSO to continue." })}</p>

          <div className="field">
            <label>Email</label>
            <input defaultValue="employee@1moby.com" />
          </div>
          <div className="field">
            <label>Password</label>
            <input type="password" defaultValue="password" />
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", color: "var(--muted)", fontSize: 14 }}>
            <label><input type="checkbox" defaultChecked /> Remember me</label>
            <span>Forgot password?</span>
          </div>

          <div className="login-actions">
            <Link className="btn primary" href="/employee/dashboard">Employee Demo</Link>
            <Link className="btn secondary" href="/manager/dashboard">Manager Demo</Link>
            <Link className="btn secondary" href="/admin/dashboard">Admin Demo</Link>
            <button className="btn secondary" type="button">Sign in with Microsoft</button>
          </div>

          <div className="btn-row" style={{ marginTop: 18 }}>
            <button className="btn secondary" onClick={toggleTheme} type="button">{theme === "light" ? "🌙" : "☀️"} Theme</button>
            <button className="btn secondary" onClick={toggleLanguage} type="button">🌐 {language === "th" ? "TH" : "EN"}</button>
          </div>
        </div>
      </section>
    </main>
  );
}
