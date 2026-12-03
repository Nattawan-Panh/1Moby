"use client";

import { Sidebar } from "./Sidebar";
import { Topbar } from "./Topbar";
import type { Role } from "@/lib/navigation";

export function AppShell({ role, children }: { role: Role; children: React.ReactNode }) {
  return (
    <div className="app-shell">
      <Sidebar role={role} />
      <main className="main-area">
        <Topbar role={role} />
        <div className="content">{children}</div>
      </main>
    </div>
  );
}
