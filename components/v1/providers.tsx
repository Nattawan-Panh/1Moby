"use client";

import { createContext, useContext, useMemo, useState } from "react";
import { useRouter } from "next/navigation";

export type Language = "th" | "en";
export type Theme = "light" | "dark";
export type LocalizedText = { th: string; en: string };

type LanguageContextValue = {
  language: Language;
  toggleLanguage: () => void;
  setLanguage: (language: Language) => void;
  text: (value: LocalizedText | string) => string;
};
type ThemeContextValue = { theme: Theme; toggleTheme: () => void; setTheme: (t: Theme) => void };

const LanguageContext = createContext<LanguageContextValue | null>(null);
const ThemeContext = createContext<ThemeContextValue | null>(null);

const setCookie = (k: string, v: string) => { document.cookie = `${k}=${v}; path=/; max-age=31536000; samesite=lax`; };

/** v1 Theme + Language providers, synced with cookies so server-rendered pages follow the same choice. */
export function AppProviders({ lang, theme: initialTheme, children }: { lang: Language; theme: Theme; children: React.ReactNode }) {
  const router = useRouter();
  const [language, setLanguageState] = useState<Language>(lang);
  const [theme, setThemeState] = useState<Theme>(initialTheme);

  const language_ = useMemo<LanguageContextValue>(() => {
    const setLanguage = (l: Language) => {
      setLanguageState(l);
      document.documentElement.lang = l;
      setCookie("lang", l);
      try { window.localStorage.setItem("1moby-language", l); } catch {}
      router.refresh();
    };
    return {
      language, setLanguage,
      toggleLanguage: () => setLanguage(language === "th" ? "en" : "th"),
      text: (value) => (typeof value === "string" ? value : value[language]),
    };
  }, [language, router]);

  const theme_ = useMemo<ThemeContextValue>(() => {
    const setTheme = (t: Theme) => {
      setThemeState(t);
      document.documentElement.dataset.theme = t;
      setCookie("theme", t);
      try { window.localStorage.setItem("1moby-theme", t); } catch {}
    };
    return { theme, setTheme, toggleTheme: () => setTheme(theme === "light" ? "dark" : "light") };
  }, [theme]);

  return (
    <ThemeContext.Provider value={theme_}>
      <LanguageContext.Provider value={language_}>{children}</LanguageContext.Provider>
    </ThemeContext.Provider>
  );
}

export function useLanguage() {
  const c = useContext(LanguageContext);
  if (!c) throw new Error("useLanguage must be used inside AppProviders");
  return c;
}
export function useTheme() {
  const c = useContext(ThemeContext);
  if (!c) throw new Error("useTheme must be used inside AppProviders");
  return c;
}
