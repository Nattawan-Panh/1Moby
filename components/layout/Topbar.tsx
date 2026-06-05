"use client";

import { usePathname } from "next/navigation";
import { useTheme } from "@/providers/ThemeProvider";
import { useLanguage } from "@/providers/LanguageProvider";
import { commonText } from "@/lib/i18n";
import type { Role } from "@/lib/navigation";
import type { CurrentUser } from "@/lib/currentUser";

type TopbarProps = {
  role: Role;
  currentUser: CurrentUser;
};

type PageMeta = {
  title: {
    th: string;
    en: string;
  };
  subtitle: {
    th: string;
    en: string;
  };
};

const dashboardMeta: Record<Role, PageMeta> = {
  employee: {
    title: {
      th: "Dashboard",
      en: "Dashboard",
    },
    subtitle: {
      th: "Track your competency, learning progress, IDP, missions, and rewards.",
      en: "Track your competency, learning progress, IDP, missions, and rewards.",
    },
  },
  manager: {
    title: {
      th: "Manager Dashboard",
      en: "Manager Dashboard",
    },
    subtitle: {
      th: "Track team assessment, competency gaps, IDP, learning, and review tasks.",
      en: "Track team assessment, competency gaps, IDP, learning, and review tasks.",
    },
  },
  admin: {
    title: {
      th: "Admin Dashboard",
      en: "Admin Dashboard",
    },
    subtitle: {
      th: "Monitor organization competency, learning, engagement, rewards, and system activity.",
      en: "Monitor organization competency, learning, engagement, rewards, and system activity.",
    },
  },
};

function getPageMeta(role: Role, pathname: string): PageMeta {
  if (pathname === `/${role}/dashboard`) {
    return dashboardMeta[role];
  }

  if (pathname.includes("assessment")) {
    return {
      title: {
        th: "Assessment",
        en: "Assessment",
      },
      subtitle: {
        th: "Manage and track competency assessment tasks.",
        en: "Manage and track competency assessment tasks.",
      },
    };
  }

  if (pathname.includes("profile") || pathname.includes("gap")) {
    return {
      title: {
        th: "Competency Profile",
        en: "Competency Profile",
      },
      subtitle: {
        th: "Review competency profile, strengths, and development gaps.",
        en: "Review competency profile, strengths, and development gaps.",
      },
    };
  }

  if (pathname.includes("idp")) {
    return {
      title: {
        th: "IDP",
        en: "IDP",
      },
      subtitle: {
        th: "Track individual development plan activities and progress.",
        en: "Track individual development plan activities and progress.",
      },
    };
  }

  if (pathname.includes("learning") || pathname.includes("lms")) {
    return {
      title: {
        th: "Learning",
        en: "Learning",
      },
      subtitle: {
        th: "Continue assigned courses, lessons, quizzes, and certificates.",
        en: "Continue assigned courses, lessons, quizzes, and certificates.",
      },
    };
  }

  if (pathname.includes("mission")) {
    return {
      title: {
        th: "Missions",
        en: "Missions",
      },
      subtitle: {
        th: "Complete daily and weekly missions to earn points.",
        en: "Complete daily and weekly missions to earn points.",
      },
    };
  }

  if (pathname.includes("point") || pathname.includes("badge")) {
    return {
      title: {
        th: "Points & Badges",
        en: "Points & Badges",
      },
      subtitle: {
        th: "View point transactions, badges, achievements, and expiring points.",
        en: "View point transactions, badges, achievements, and expiring points.",
      },
    };
  }

  if (pathname.includes("reward")) {
    return {
      title: {
        th: "Rewards",
        en: "Rewards",
      },
      subtitle: {
        th: "Browse rewards, redeem points, and track pickup status.",
        en: "Browse rewards, redeem points, and track pickup status.",
      },
    };
  }

  if (pathname.includes("notification")) {
    return {
      title: {
        th: "Notifications",
        en: "Notifications",
      },
      subtitle: {
        th: "View assessment, learning, IDP, point, and reward notifications.",
        en: "View assessment, learning, IDP, point, and reward notifications.",
      },
    };
  }

  return dashboardMeta[role];
}

export function Topbar({ role, currentUser }: TopbarProps) {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();
  const { language, toggleLanguage, text } = useLanguage();

  const pageMeta = getPageMeta(role, pathname);
  const userPosition = text(currentUser.position);

  return (
    <header className="topbar">
      <div className="topbar-title-area">
        <div>
          <h1>{text(pageMeta.title)}</h1>
          <p>{text(pageMeta.subtitle)}</p>
        </div>

        <div className="topbar-divider" />

        <p className="topbar-welcome">
          {text({ th: "Welcome back,", en: "Welcome back," })}{" "}
          <strong>{currentUser.name}</strong>
        </p>
      </div>

      <div className="top-actions">
        <div className="search topbar-search">
          <input aria-label="Search" placeholder={text(commonText.searchPlaceholder)} />
        </div>

        <button
          className="topbar-segmented topbar-theme-toggle"
          onClick={toggleTheme}
          type="button"
          aria-label="Toggle theme"
        >
          <span className={theme === "light" ? "active" : ""}>☀️</span>
          <span className={theme === "dark" ? "active" : ""}>🌙</span>
        </button>

        <button
          className="topbar-segmented topbar-language-toggle"
          onClick={toggleLanguage}
          type="button"
          aria-label="Toggle language"
        >
          <span className={language === "th" ? "active" : ""}>TH</span>
          <span className={language === "en" ? "active" : ""}>EN</span>
        </button>

        <div className="user-chip">
          <span className="avatar">{currentUser.avatarText}</span>

          <div>
            <strong>{currentUser.name}</strong>
            <span>{userPosition}</span>
          </div>
        </div>
      </div>
    </header>
  );
}