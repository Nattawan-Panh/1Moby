import Link from "next/link";
import type { ReactNode } from "react";
import { Inbox } from "lucide-react";
import { GAP_META, gapLabel, GROUPS } from "@/lib/constants";
import type { Lang } from "@/lib/session";

export type Tone = "blue" | "orange" | "yellow" | "green" | "red" | "purple" | "teal" | "gray";

export function Card({ title, action, children, className = "", sub }: { title?: ReactNode; action?: ReactNode; children: ReactNode; className?: string; sub?: ReactNode }) {
  return (
    <section className={`card ${className}`}>
      {(title || action) && (
        <div className="card-head">
          {typeof title === "string" ? <h3>{title}</h3> : title}
          {action}
        </div>
      )}
      {sub && <div className="card-sub">{sub}</div>}
      {children}
    </section>
  );
}

export function Kpi({ label, value, hint, icon, tone = "blue", bar, barTone }: { label: ReactNode; value: ReactNode; hint?: ReactNode; icon?: ReactNode; tone?: Tone; bar?: number; barTone?: string }) {
  return (
    <div className="card kpi">
      <div className="label">{label}</div>
      <div className="value">{value}</div>
      {hint && <div className="hint">{hint}</div>}
      {icon && <div className={`ico tone-${tone}`}>{icon}</div>}
      {bar !== undefined && <div className="mt8"><Bar value={bar} tone={barTone} /></div>}
    </div>
  );
}

export function Badge({ tone = "blue", children }: { tone?: Tone; children: ReactNode }) {
  return <span className={`badge tone-${tone}`}>{children}</span>;
}

export function Bar({ value, tone, thick }: { value: number; tone?: string; thick?: boolean }) {
  const v = Math.max(0, Math.min(100, Math.round(value || 0)));
  return <div className={`bar ${tone ?? ""} ${thick ? "thick" : ""}`}><i style={{ width: `${v}%` }} /></div>;
}

export function Ring({ value, size = 64, stroke = 7, color = "var(--primary)", label }: { value: number; size?: number; stroke?: number; color?: string; label?: ReactNode }) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const v = Math.max(0, Math.min(100, value || 0));
  return (
    <div className="ring" style={{ width: size, height: size }}>
      <svg width={size} height={size}>
        <circle cx={size / 2} cy={size / 2} r={r} stroke="#e9edf4" strokeWidth={stroke} fill="none" />
        <circle cx={size / 2} cy={size / 2} r={r} stroke={color} strokeWidth={stroke} fill="none" strokeLinecap="round" strokeDasharray={`${(v / 100) * c} ${c}`} />
      </svg>
      <b style={{ fontSize: size > 80 ? 20 : 13 }}>{label ?? `${Math.round(v)}%`}</b>
    </div>
  );
}

const AV_COLORS = ["#006BFF", "#16A34A", "#7C3AED", "#FC4C02", "#E11D48", "#0E9F9A", "#475569", "#D97706"];
export function Avatar({ name, size }: { name: string; size?: "sm" | "lg" }) {
  const initials = name.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join("").toUpperCase();
  const color = AV_COLORS[[...name].reduce((a, ch) => a + ch.charCodeAt(0), 0) % AV_COLORS.length];
  return <span className={`avatar ${size ?? ""}`} style={{ background: color }}>{initials}</span>;
}

export function Person({ name, sub, href }: { name: string; sub?: ReactNode; href?: string }) {
  const inner = (
    <div className="person">
      <Avatar name={name} size="sm" />
      <div><b>{name}</b>{sub && <span>{sub}</span>}</div>
    </div>
  );
  return href ? <Link href={href}>{inner}</Link> : inner;
}

export function Empty({ title, children, icon }: { title: string; children?: ReactNode; icon?: ReactNode }) {
  return <div className="empty">{icon ?? <Inbox />}<b>{title}</b>{children}</div>;
}

export function Tabs({ items, active }: { items: { key: string; label: ReactNode; href: string; count?: number }[]; active: string }) {
  return (
    <nav className="tabs">
      {items.map((t) => (
        <Link key={t.key} href={t.href} className={t.key === active ? "on" : ""}>
          {t.label}{t.count !== undefined && <span className="n">{t.count}</span>}
        </Link>
      ))}
    </nav>
  );
}

export function PageHead({ title, sub, actions, crumbs }: { title: ReactNode; sub?: ReactNode; actions?: ReactNode; crumbs?: { label: string; href?: string }[] }) {
  return (
    <div className="page-head">
      <div>
        {crumbs && (
          <div className="crumbs">
            {crumbs.map((c, i) => (
              <span key={i} className="row" style={{ gap: 6 }}>
                {c.href ? <Link href={c.href}>{c.label}</Link> : <span>{c.label}</span>}
                {i < crumbs.length - 1 && <span>›</span>}
              </span>
            ))}
          </div>
        )}
        <h2>{title}</h2>
        {sub && <p>{sub}</p>}
      </div>
      {actions && <div className="row wrap">{actions}</div>}
    </div>
  );
}

export function GroupTag({ group }: { group: string }) {
  const g = GROUPS.find((x) => x.code === group);
  const cls = group === "CORE" ? "tag-core" : group === "MANAGERIAL" ? "tag-mgr" : "tag-func";
  return <span className={`badge ${cls}`}>{g?.short ?? group}</span>;
}

export function GapBadge({ gap, lang }: { gap: number | null | undefined; lang: Lang }) {
  const l = gapLabel(gap);
  if (!l) return <Badge tone="gray">N/A</Badge>;
  const m = GAP_META[l];
  const tone = (m.tone === "danger" ? "red" : m.tone === "warning" ? "yellow" : m.tone === "success" ? "green" : "blue") as Tone;
  return <Badge tone={tone}>{lang === "th" ? m.th : m.en}</Badge>;
}

export function GapNum({ gap }: { gap: number | null | undefined }) {
  if (gap === null || gap === undefined) return <span className="muted">–</span>;
  const color = gap < 0 ? "var(--red)" : gap > 0 ? "var(--green)" : "var(--muted)";
  return <b style={{ color }}>{gap > 0 ? `+${gap}` : gap}</b>;
}

export const STATUS: Record<string, { tone: Tone; en: string; th: string }> = {
  NOT_STARTED: { tone: "gray", en: "Not Started", th: "ยังไม่เริ่ม" },
  SELF_IN_PROGRESS: { tone: "yellow", en: "In Progress", th: "กำลังทำ" },
  SELF_SUBMITTED: { tone: "blue", en: "Awaiting Manager", th: "รอหัวหน้าประเมิน" },
  MANAGER_IN_PROGRESS: { tone: "purple", en: "Manager Reviewing", th: "หัวหน้ากำลังประเมิน" },
  COMPLETED: { tone: "green", en: "Completed", th: "เสร็จสิ้น" },
  IN_PROGRESS: { tone: "blue", en: "In Progress", th: "กำลังดำเนินการ" },
  ENROLLED: { tone: "gray", en: "Enrolled", th: "ลงทะเบียนแล้ว" },
  LOCKED: { tone: "red", en: "Locked", th: "ถูกล็อก" },
  PENDING: { tone: "yellow", en: "Pending", th: "รอดำเนินการ" },
  APPROVED: { tone: "blue", en: "Approved", th: "อนุมัติแล้ว" },
  READY: { tone: "purple", en: "Ready for Pickup", th: "พร้อมรับของ" },
  PICKED_UP: { tone: "green", en: "Picked Up", th: "รับของแล้ว" },
  REJECTED: { tone: "red", en: "Rejected", th: "ไม่อนุมัติ" },
  ACTIVE: { tone: "green", en: "Active", th: "เปิดใช้งาน" },
  DRAFT: { tone: "gray", en: "Draft", th: "ฉบับร่าง" },
  CLOSED: { tone: "gray", en: "Closed", th: "ปิดแล้ว" },
  SENT: { tone: "green", en: "Sent", th: "ส่งแล้ว" },
  LOGGED: { tone: "gray", en: "Logged", th: "บันทึก" },
  FAILED: { tone: "red", en: "Failed", th: "ล้มเหลว" },
};
export function StatusBadge({ status, lang }: { status: string; lang: Lang }) {
  const s = STATUS[status] ?? { tone: "gray" as Tone, en: status, th: status };
  return <Badge tone={s.tone}>{lang === "th" ? s.th : s.en}</Badge>;
}

export function fmtDate(d: Date | string | null | undefined, lang: Lang = "en", withTime = false) {
  if (!d) return "–";
  const date = typeof d === "string" ? new Date(d) : d;
  return date.toLocaleDateString(lang === "th" ? "th-TH" : "en-GB", {
    day: "numeric", month: "short", year: "numeric", ...(withTime ? { hour: "2-digit", minute: "2-digit" } : {}),
  });
}
export function daysUntil(d: Date | null | undefined) {
  if (!d) return null;
  return Math.ceil((d.getTime() - Date.now()) / 86400000);
}
export const fullName = (u: { firstName: string; lastName: string }) => `${u.firstName} ${u.lastName}`.trim();
export const num = (n: number | null | undefined, digits = 2) => (n === null || n === undefined ? "–" : Number(n).toFixed(digits).replace(/\.?0+$/, "") || "0");
