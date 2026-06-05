"use client";

import { Sidebar } from "./Sidebar";
import { Topbar } from "./Topbar";
import { getCurrentUser } from "@/lib/currentUser";
import type { Role } from "@/lib/navigation";

export function AppShell({ role, children }: { role: Role; children: React.ReactNode }) {
  const currentUser = getCurrentUser(role);

  return (
    <div className="app-shell">
      <Sidebar role={role} />
      <main className="main-area">
        <Topbar role={role} currentUser={currentUser} />
        <div className="content">{children}</div>
      </main>
    </div>
  );
}