"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLanguage, useTheme, type LocalizedText } from "./providers";
import { adminNav, allNavItems } from "@/lib/nav";

type Role = "employee" | "manager" | "admin";
type NavItem = { label: LocalizedText; href: string; badge?: "notifications" | "approvals" };
type NavGroup = { title: LocalizedText; items: NavItem[] };

const mine: NavItem[] = [
  { label: { en: "Dashboard", th: "แดชบอร์ด" }, href: "/me/dashboard" },
  { label: { en: "My Assessment", th: "การประเมินของฉัน" }, href: "/me/assessment" },
  { label: { en: "My Competency Profile", th: "โปรไฟล์สมรรถนะ" }, href: "/me/profile" },
  { label: { en: "My IDP", th: "IDP ของฉัน" }, href: "/me/idp" },
  { label: { en: "My Learning", th: "การเรียนของฉัน" }, href: "/me/learning" },
  { label: { en: "Missions", th: "ภารกิจ" }, href: "/me/missions" },
  { label: { en: "Points & Badges", th: "คะแนนและเหรียญตรา" }, href: "/me/points" },
  { label: { en: "Leaderboard", th: "Top Learner" }, href: "/me/leaderboard" },
  { label: { en: "Rewards", th: "รางวัล" }, href: "/me/rewards" },
  { label: { en: "Notifications", th: "แจ้งเตือน" }, href: "/me/notifications" },
];
const team: NavItem[] = [
  { label: { en: "Team Dashboard", th: "แดชบอร์ดทีม" }, href: "/team/dashboard" },
  { label: { en: "Team Assessment", th: "การประเมินทีม" }, href: "/team/assessment" },
  { label: { en: "Team Competency", th: "สมรรถนะทีม" }, href: "/team/competency" },
  { label: { en: "Team Members", th: "สมาชิกในทีม" }, href: "/team/members" },
  { label: { en: "Team IDP", th: "IDP ของทีม" }, href: "/team/idp" },
  { label: { en: "Team Learning", th: "การเรียนรู้ของทีม" }, href: "/team/learning" },
];
const navigation: Record<Role, NavGroup[]> = {
  employee: [{ title: { th: "Main", en: "Main" }, items: mine }],
  manager: [{ title: { th: "My Workspace", en: "My Workspace" }, items: mine }, { title: { th: "Team", en: "Team" }, items: team }],
  admin: [{ title: { th: "My Workspace", en: "My Workspace" }, items: mine }, { title: { th: "Team", en: "Team" }, items: team },
    { title: { th: "Administration", en: "Administration" }, items: [{ label: { en: "Admin Console", th: "ระบบผู้ดูแล" }, href: "/admin/dashboard" }] }],
};

// Admin console menu: same items as before (lib/nav), drawn in the v1 sidebar style.
const adminGroups: NavGroup[] = [
  ...adminNav.map((g) => ({
    title: g.title ? { th: g.title.th, en: g.title.en } : { th: "ภาพรวม", en: "Overview" },
    items: g.items.map((i) => ({ label: { th: i.th, en: i.en }, href: i.href, badge: i.badge })),
  })),
  { title: { th: "พื้นที่ส่วนตัว", en: "My Space" }, items: [{ label: { th: "แดชบอร์ดของฉัน", en: "My Dashboard" }, href: "/me/dashboard" }] },
];

type Meta = { title: LocalizedText; subtitle: LocalizedText };
const META: [string, Meta][] = [
  ["/me/dashboard", { title: { th: "Dashboard", en: "Dashboard" }, subtitle: { th: "Track your competency, learning progress, IDP, missions, and rewards.", en: "Track your competency, learning progress, IDP, missions, and rewards." } }],
  ["/team/dashboard", { title: { th: "Manager Dashboard", en: "Manager Dashboard" }, subtitle: { th: "Track team assessment, competency gaps, IDP, learning, and review tasks.", en: "Track team assessment, competency gaps, IDP, learning, and review tasks." } }],
  ["assessment", { title: { th: "Assessment", en: "Assessment" }, subtitle: { th: "Manage and track competency assessment tasks.", en: "Manage and track competency assessment tasks." } }],
  ["competency", { title: { th: "Competency Profile", en: "Competency Profile" }, subtitle: { th: "Review competency profile, strengths, and development gaps.", en: "Review competency profile, strengths, and development gaps." } }],
  ["profile", { title: { th: "Competency Profile", en: "Competency Profile" }, subtitle: { th: "Review competency profile, strengths, and development gaps.", en: "Review competency profile, strengths, and development gaps." } }],
  ["members", { title: { th: "Team Members", en: "Team Members" }, subtitle: { th: "View your team members and their progress.", en: "View your team members and their progress." } }],
  ["idp", { title: { th: "IDP", en: "IDP" }, subtitle: { th: "Track individual development plan activities and progress.", en: "Track individual development plan activities and progress." } }],
  ["learning", { title: { th: "Learning", en: "Learning" }, subtitle: { th: "Continue assigned courses, lessons, quizzes, and certificates.", en: "Continue assigned courses, lessons, quizzes, and certificates." } }],
  ["mission", { title: { th: "Missions", en: "Missions" }, subtitle: { th: "Complete daily and weekly missions to earn points.", en: "Complete daily and weekly missions to earn points." } }],
  ["points", { title: { th: "Points & Badges", en: "Points & Badges" }, subtitle: { th: "View point transactions, badges, achievements, and expiring points.", en: "View point transactions, badges, achievements, and expiring points." } }],
  ["leaderboard", { title: { th: "Leaderboard", en: "Leaderboard" }, subtitle: { th: "Top learners ranking.", en: "Top learners ranking." } }],
  ["reward", { title: { th: "Rewards", en: "Rewards" }, subtitle: { th: "Browse rewards, redeem points, and track pickup status.", en: "Browse rewards, redeem points, and track pickup status." } }],
  ["notification", { title: { th: "Notifications", en: "Notifications" }, subtitle: { th: "View assessment, learning, IDP, point, and reward notifications.", en: "View assessment, learning, IDP, point, and reward notifications." } }],
];

export type ShellUser = { name: string; position: string; role: "EMPLOYEE" | "MANAGER" | "ADMIN"; avatarText: string };
const roleOf = (r: ShellUser["role"]): Role => (r === "ADMIN" ? "admin" : r === "MANAGER" ? "manager" : "employee");

export type ShellArea = "me" | "admin";

export function V1Sidebar({ user, unread, approvals = 0, area = "me" }: { user: ShellUser; unread: number; approvals?: number; area?: ShellArea }) {
  const pathname = usePathname();
  const { text } = useLanguage();
  const role = roleOf(user.role);
  const groups = area === "admin" ? adminGroups : navigation[role];
  const counts = { notifications: unread, approvals };
  return (
    <aside className="sidebar">
      <div className="sidebar-inner">
        <div className="sidebar-top">
          <Link className="sidebar-logo" href={area === "admin" ? "/admin/dashboard" : "/me/dashboard"}>
            <img src="/images/logo-1moby-white.png" alt="1Moby" />
            <div><strong>1Moby</strong><span>{area === "admin" ? "ADMIN CONSOLE" : `${role.toUpperCase()} Portal`}</span></div>
          </Link>
          <div className="sidebar-role-pill"><span className="sidebar-role-dot" />{role === "admin" ? "Admin" : role === "manager" ? "Manager" : "Employee"}</div>
          <nav className="sidebar-nav" aria-label={`${role} navigation`}>
            {groups.map((group) => (
              <div key={group.title.en}>
                <div className="nav-group-title">{text(group.title)}</div>
                {group.items.map((item) => {
                  const active = pathname === item.href || (pathname.startsWith(`${item.href}/`) && item.href.split("/").length > 2);
                  const count = item.badge ? counts[item.badge] : item.href === "/me/notifications" ? unread : 0;
                  const badge = count > 0;
                  return (
                    <Link key={item.href} className={`nav-link ${active ? "active" : ""}`} href={item.href}>
                      <span>{text(item.label)}</span>
                      {badge ? <span className="nav-count" style={{ marginLeft: "auto", background: "#FC4C02", color: "#fff", borderRadius: 999, fontSize: 11, fontWeight: 700, padding: "1px 7px" }}>{count > 99 ? "99+" : count}</span> : <span className="nav-dot" />}
                    </Link>
                  );
                })}
              </div>
            ))}
          </nav>
        </div>
        <div className="sidebar-footer">
          <form action="/api/logout" method="post">
            <button className="sidebar-logout-button" type="submit"><span>↩</span>{text({ th: "ออกจากระบบ", en: "Logout" })}</button>
          </form>
        </div>
      </div>
    </aside>
  );
}

export function V1Topbar({ user, area = "me" }: { user: ShellUser; area?: ShellArea }) {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();
  const { language, toggleLanguage, text } = useLanguage();
  const adminItem = area === "admin"
    ? [...allNavItems].sort((a, b) => b.href.length - a.href.length).find((i) => pathname === i.href || pathname.startsWith(`${i.href}/`))
    : undefined;
  const meta: Meta = adminItem
    ? { title: { th: adminItem.th, en: adminItem.en }, subtitle: { th: adminItem.subTh ?? "", en: adminItem.subEn ?? "" } }
    : META.find(([k]) => (k.startsWith("/") ? pathname === k : pathname.includes(k)))?.[1] ?? META[0][1];
  return (
    <header className="topbar">
      <div className="topbar-title-area">
        <div><h1>{text(meta.title)}</h1><p>{text(meta.subtitle)}</p></div>
        <div className="topbar-divider" />
        <p className="topbar-welcome">{text({ th: "Welcome back,", en: "Welcome back," })} <strong>{user.name.split(" ")[0]}</strong></p>
      </div>
      <div className="top-actions">
        <form className="search topbar-search" action={area === "admin" ? "/admin/users" : "/me/learning/catalog"}>
          <input name="q" aria-label="Search" placeholder={area === "admin" ? text({ th: "ค้นหาพนักงาน…", en: "Search employees…" }) : text({ th: "ค้นหาเมนู ข้อมูล หรือพนักงาน", en: "Search menus, records, or employees" })} />
        </form>
        <button className="topbar-segmented topbar-theme-toggle" onClick={toggleTheme} type="button" aria-label="Toggle theme">
          <span className={theme === "light" ? "active" : ""}>☀️</span><span className={theme === "dark" ? "active" : ""}>🌙</span>
        </button>
        <button className="topbar-segmented topbar-language-toggle" onClick={toggleLanguage} type="button" aria-label="Toggle language">
          <span className={language === "th" ? "active" : ""}>TH</span><span className={language === "en" ? "active" : ""}>EN</span>
        </button>
        <div className="user-chip">
          <span className="avatar">{user.avatarText}</span>
          <div><strong>{user.name}</strong><span>{user.position}</span></div>
        </div>
      </div>
    </header>
  );
}

/** Wraps new-design pages in a `.nx` island; ported v1 pages render as-is. */
export function ContentArea({ children, ported }: { children: React.ReactNode; ported: string[] }) {
  const pathname = usePathname();
  const isV1 = ported.some((p) => new RegExp(p).test(pathname));
  return isV1 ? <>{children}</> : <div className="nx">{children}</div>;
}
