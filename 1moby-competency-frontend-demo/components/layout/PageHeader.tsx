"use client";

import Link from "next/link";
import type { PageAction } from "@/data/pages";
import { useLanguage } from "@/providers/LanguageProvider";

export function PageHeader({ title, description, actions }: { title: string; description: string; actions: PageAction[] }) {
  const { text } = useLanguage();
  return (
    <div className="page-header">
      <div>
        <div className="breadcrumbs"><span>1Moby</span><span>/</span><span>{title}</span></div>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
      <div className="btn-row">
        {actions.slice(0, 2).map((action, index) => (
          <Link key={action.href} className={`btn ${index === 0 ? "primary" : "secondary"}`} href={action.href}>
            {text(action.label)}
          </Link>
        ))}
      </div>
    </div>
  );
}
