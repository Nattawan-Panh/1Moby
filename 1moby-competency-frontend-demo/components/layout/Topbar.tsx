"use client";

import Link from "next/link";
import { useTheme } from "@/providers/ThemeProvider";
import { useLanguage } from "@/providers/LanguageProvider";
import { commonText } from "@/lib/i18n";
import type { Role } from "@/lib/navigation";
import { getDemoUserForRole } from "@/lib/teamAccess";

export function Topbar({ role }: { role: Role }) {
  const { theme, toggleTheme } = useTheme();
  const { language, toggleLanguage, text } = useLanguage();
  const user = getDemoUserForRole(role);

  return (
    <header className="topbar">
      <div className="search">
        <input aria-label="Search" placeholder={text(commonText.searchPlaceholder)} />
      </div>
      <div className="top-actions">
        <button className="btn secondary" onClick={toggleTheme} type="button">
          {theme === "light" ? "🌙" : "☀️"} {text(commonText.theme)}
        </button>
        <button className="btn secondary" onClick={toggleLanguage} type="button">
          🌐 {language === "th" ? "TH" : "EN"}
        </button>
        <Link className="btn secondary" href="/login">Login</Link>
        <div className="user-chip">
          <span className="avatar">1M</span>
          <div>
            <strong>{user?.name ?? role}</strong>
            <div style={{ fontSize: 12, color: "var(--muted)" }}>{user?.jobTitle ?? text(commonText.demoMode)}</div>
          </div>
        </div>
      </div>
    </header>
  );
}
