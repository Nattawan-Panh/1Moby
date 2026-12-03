"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutGrid, ClipboardList, User, Map, BookOpen, Target, Star, Trophy, Gift, Bell, Users, Home, Shield, ShieldCheck,
  BarChart3, Zap, FileText, Settings, LogOut, Search, Briefcase,
} from "lucide-react";
import { adminNav, allNavItems, personalNav, teamNav, type NavItem } from "@/lib/nav";
import { LangToggle } from "./client";

const ICONS: Record<string, typeof Home> = {
  grid: LayoutGrid, clipboard: ClipboardList, user: User, map: Map, book: BookOpen, target: Target, star: Star, trophy: Trophy,
  gift: Gift, bell: Bell, users: Users, home: Home, shield: Shield, shieldcheck: ShieldCheck, chart: BarChart3, zap: Zap, file: FileText, settings: Settings,
};

type ShellUser = { name: string; position: string; role: "EMPLOYEE" | "MANAGER" | "ADMIN"; code: string };

function NavLink({ item, lang, counts }: { item: NavItem; lang: "th" | "en"; counts: Record<string, number> }) {
  const pathname = usePathname();
  const Icon = ICONS[item.icon] ?? LayoutGrid;
  const active = pathname === item.href || (pathname.startsWith(item.href + "/") && item.href.split("/").length > 2);
  const c = item.badge ? counts[item.badge] : 0;
  return (
    <Link href={item.href} className={active ? "active" : ""}>
      <Icon /> <span>{lang === "th" ? item.th : item.en}</span>
      {c > 0 && <span className="count">{c > 99 ? "99+" : c}</span>}
    </Link>
  );
}

export function Sidebar({ user, lang, counts, area }: { user: ShellUser; lang: "th" | "en"; counts: Record<string, number>; area: "me" | "admin" }) {
  const t = (th: string, en: string) => (lang === "th" ? th : en);
  const roleLabel = user.role === "ADMIN" ? "Admin" : user.role === "MANAGER" ? "Manager" : "Employee";
  return (
    <aside className={`sidebar ${area === "admin" ? "admin" : ""}`}>
      <div className="sidebar-head">
        <img src="/logo-1moby-white.png" alt="1MOBY" />
        <span className="role-chip"><i />{roleLabel}</span>
      </div>
      <nav className="nav">
        {area === "admin" ? (
          <>
            {adminNav.map((g, i) => (
              <div key={i}>
                {g.title && <div className="nav-section">{t(g.title.th, g.title.en)}</div>}
                {g.items.map((it) => <NavLink key={it.href} item={it} lang={lang} counts={counts} />)}
              </div>
            ))}
            <div className="nav-section">{t("พื้นที่ส่วนตัว", "My Space")}</div>
            <Link href="/me/dashboard"><Briefcase /> <span>{t("แดชบอร์ดของฉัน", "My Dashboard")}</span></Link>
          </>
        ) : (
          <>
            {personalNav.map((it) => <NavLink key={it.href} item={it} lang={lang} counts={counts} />)}
            {(user.role === "MANAGER" || user.role === "ADMIN") && (
              <>
                <div className="nav-section"><Users size={13} /> {t("ทีม", "Team")}</div>
                {teamNav.map((it) => <NavLink key={it.href} item={it} lang={lang} counts={counts} />)}
              </>
            )}
            {user.role === "ADMIN" && (
              <>
                <div className="nav-section">Admin</div>
                <Link href="/admin/dashboard"><Settings /> <span>{t("ระบบผู้ดูแล", "Admin Console")}</span></Link>
              </>
            )}
          </>
        )}
      </nav>
      <div className="sidebar-user">
        <span className="avatar sm" style={{ background: "var(--orange)" }}>{user.name.split(" ").map((w) => w[0]).slice(0, 2).join("")}</span>
        <div style={{ minWidth: 0, flex: 1 }}>
          <b style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{user.name}</b>
          <span>EMP-{user.code}</span>
        </div>
        <form action="/api/logout" method="post">
          <button className="icon-btn" style={{ width: 30, height: 30, background: "transparent", borderColor: "rgba(255,255,255,.25)", color: "#fff" }} title={t("ออกจากระบบ", "Sign out")}>
            <LogOut size={14} />
          </button>
        </form>
      </div>
    </aside>
  );
}

export function Topbar({ user, lang, unread }: { user: ShellUser; lang: "th" | "en"; unread: number }) {
  const pathname = usePathname();
  const t = (th: string, en: string) => (lang === "th" ? th : en);
  const item = [...allNavItems].sort((a, b) => b.href.length - a.href.length).find((i) => pathname === i.href || pathname.startsWith(i.href + "/"));
  const first = user.name.split(" ")[0];
  return (
    <header className="topbar">
      <div className="topbar-title">
        <h1>{item ? t(item.th, item.en) : "1Moby"} <small>{t("ยินดีต้อนรับ", "Welcome back")}, <b>{first}</b></small></h1>
        <p>{item ? t(item.subTh ?? "", item.subEn ?? "") : ""}</p>
      </div>
      <form action={pathname.startsWith("/admin") ? "/admin/users" : "/me/learning/catalog"} className="search">
        <Search size={15} />
        <input name="q" placeholder={pathname.startsWith("/admin") ? t("ค้นหาพนักงาน…", "Search users…") : t("ค้นหาคอร์ส…", "Search courses…")} />
      </form>
      <LangToggle lang={lang} />
      <Link href="/me/notifications" className="icon-btn" aria-label="Notifications">
        <Bell size={17} />{unread > 0 && <span className="dot" />}
      </Link>
      <div className="me">
        <span className="avatar">{user.name.split(" ").map((w) => w[0]).slice(0, 2).join("")}</span>
        <div><b>{user.name}</b><span>{user.position}</span></div>
      </div>
    </header>
  );
}
