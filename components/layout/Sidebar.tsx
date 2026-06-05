"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { navigation, type Role } from "@/lib/navigation";
import { useLanguage } from "@/providers/LanguageProvider";

const roleLabel: Record<Role, { th: string; en: string }> = {
  employee: {
    th: "Employee",
    en: "Employee",
  },
  manager: {
    th: "Manager",
    en: "Manager",
  },
  admin: {
    th: "Admin",
    en: "Admin",
  },
};

export function Sidebar({ role }: { role: Role }) {
  const pathname = usePathname();
  const router = useRouter();
  const { text } = useLanguage();
  const groups = navigation[role];

  function handleLogout() {
    /*
      สำหรับ Demo:
      ให้กลับไปหน้า Login

      สำหรับระบบจริง:
      ให้เพิ่ม logic clear session / token / cookie ก่อน redirect
    */
    router.push("/login");
  }

  return (
    <aside className="sidebar">
      <div className="sidebar-inner">
        <div>
          <Link className="sidebar-logo" href={`/${role}/dashboard`}>
            <img src="/images/logo-1moby-white.png" alt="1Moby" />
            <div>
              <strong>1Moby</strong>
              <span>{role.toUpperCase()} Portal</span>
            </div>
          </Link>

          <div className="sidebar-role-pill">
            <span className="sidebar-role-dot" />
            {text(roleLabel[role])}
          </div>

          <nav className="sidebar-nav" aria-label={`${role} navigation`}>
            {groups.map((group) => (
              <div key={text(group.title)}>
                <div className="nav-group-title">{text(group.title)}</div>

                {group.items.map((item) => {
                  const active = pathname === item.href || pathname.startsWith(`${item.href}/`);

                  return (
                    <Link
                      key={item.href}
                      className={`nav-link ${active ? "active" : ""}`}
                      href={item.href}
                    >
                      <span>{text(item.label)}</span>
                      <span className="nav-dot" />
                    </Link>
                  );
                })}
              </div>
            ))}
          </nav>
        </div>

        <div className="sidebar-footer">
          <button className="sidebar-logout-button" type="button" onClick={handleLogout}>
            <span>↩</span>
            {text({ th: "ออกจากระบบ", en: "Logout" })}
          </button>
        </div>
      </div>
    </aside>
  );
}