"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navigation, type Role } from "@/lib/navigation";
import { useLanguage } from "@/providers/LanguageProvider";

export function Sidebar({ role }: { role: Role }) {
  const pathname = usePathname();
  const { text } = useLanguage();
  const groups = navigation[role];

  return (
    <aside className="sidebar">
      <Link className="sidebar-logo" href={`/${role}/dashboard`}>
        <img src="/images/logo-1moby-white.png" alt="1Moby" />
        <div>
          <strong>1Moby</strong>
          <span>{role.toUpperCase()} Portal</span>
        </div>
      </Link>
      {groups.map((group) => (
        <div key={text(group.title)}>
          <div className="nav-group-title">{text(group.title)}</div>
          {group.items.map((item) => {
            const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link key={item.href} className={`nav-link ${active ? "active" : ""}`} href={item.href}>
                <span>{text(item.label)}</span>
                <span className="nav-dot" />
              </Link>
            );
          })}
        </div>
      ))}
    </aside>
  );
}
