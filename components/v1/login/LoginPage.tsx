"use client";

import { useTheme } from "@/components/v1/providers";
import { useLanguage } from "@/components/v1/providers";
import LoginHero from "./LoginHero";
import LoginForm, { type LoginPersona } from "./LoginForm";

type LoginPageProps = {
  error: { th: string; en: string } | null;
  domain: string;
  sso: { microsoft: boolean; google: boolean };
  personas: LoginPersona[];
};

export default function LoginPage({ error, domain, sso, personas }: LoginPageProps) {
  const { theme, toggleTheme } = useTheme();
  const { language, toggleLanguage, text } = useLanguage();

  return (
    <div className="v1">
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

        <LoginForm text={text} error={error} domain={domain} sso={sso} personas={personas} />
      </section>
    </main>
    </div>
  );
}