"use client";

import { useTheme } from "@/providers/ThemeProvider";
import { useLanguage } from "@/providers/LanguageProvider";
import LoginHero from "./LoginHero";
import LoginForm from "./LoginForm";

export default function LoginPage() {
  const { theme, toggleTheme } = useTheme();
  const { language, toggleLanguage, text } = useLanguage();

  return (
    <main className="login-page">
      <LoginHero text={text} />

      <section className="login-panel">
        <div className="login-top-actions">
          <button className="login-icon-button" onClick={toggleTheme} type="button">
            <span>{theme === "light" ? "🌙" : "☀️"}</span>
            <span>{text({ th: theme === "light" ? "โหมดมืด" : "โหมดสว่าง", en: theme === "light" ? "Dark" : "Light" })}</span>
          </button>

          <button className="login-icon-button" onClick={toggleLanguage} type="button">
            <span>🌐</span>
            <span>{language === "th" ? "EN" : "TH"}</span>
          </button>
        </div>

        <LoginForm text={text} />
      </section>
    </main>
  );
}