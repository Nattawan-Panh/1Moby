import Link from "next/link";
import type { TextFunction } from "./myIDPTypes";

type IDPActionBarProps = {
  text: TextFunction;
};

const actions = [
  {
    href: "/employee/idp/update",
    icon: "◎",
    title: {
      th: "Update Progress",
      en: "Update Progress",
    },
    detail: {
      th: "Update your activity progress",
      en: "Update your activity progress",
    },
    tone: "blue",
  },
  {
    href: "/employee/idp/evidence",
    icon: "⇧",
    title: {
      th: "Upload Evidence",
      en: "Upload Evidence",
    },
    detail: {
      th: "Upload documents or proof",
      en: "Upload documents or proof",
    },
    tone: "green",
  },
  {
    href: "/employee/learning",
    icon: "▣",
    title: {
      th: "View Recommended Course",
      en: "View Recommended Course",
    },
    detail: {
      th: "See recommended learning",
      en: "See recommended learning",
    },
    tone: "orange",
  },
  {
    href: "/employee/idp/export",
    icon: "⇩",
    title: {
      th: "Export Result",
      en: "Export Result",
    },
    detail: {
      th: "Download IDP report",
      en: "Download IDP report",
    },
    tone: "purple",
  },
];

export default function IDPActionBar({ text }: IDPActionBarProps) {
  return (
    <section className="card my-idp-action-bar">
      {actions.map((action) => (
        <Link key={action.href} href={action.href} className="my-idp-action-item">
          <span className={`my-idp-action-icon my-idp-tone-${action.tone}`}>{action.icon}</span>

          <div>
            <strong>{text(action.title)}</strong>
            <p>{text(action.detail)}</p>
          </div>
        </Link>
      ))}
    </section>
  );
}
