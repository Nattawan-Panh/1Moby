"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { useFormStatus } from "react-dom";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { CheckCircle2, X, AlertTriangle } from "lucide-react";

export function LangToggle({ lang }: { lang: "th" | "en" }) {
  const router = useRouter();
  const set = (l: string) => {
    document.cookie = `lang=${l}; path=/; max-age=31536000; samesite=lax`;
    router.refresh();
  };
  return (
    <div className="lang">
      <button type="button" className={lang === "th" ? "on" : ""} onClick={() => set("th")}>TH</button>
      <button type="button" className={lang === "en" ? "on" : ""} onClick={() => set("en")}>EN</button>
    </div>
  );
}

export function Submit({ children, className = "btn btn-primary", pendingText, confirm, name, value, disabled }: {
  children: ReactNode; className?: string; pendingText?: string; confirm?: string; name?: string; value?: string; disabled?: boolean;
}) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit" className={className} disabled={pending || disabled} name={name} value={value}
      onClick={(e) => { if (confirm && !window.confirm(confirm)) e.preventDefault(); }}
    >
      {pending ? pendingText ?? "…" : children}
    </button>
  );
}

/** Shows ?ok= / ?err= flash messages set by server actions after redirect. */
export function Flash() {
  const sp = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const ok = sp.get("ok");
  const err = sp.get("err");
  const [show, setShow] = useState<{ ok?: string | null; err?: string | null } | null>(null);
  useEffect(() => {
    if (!ok && !err) return;
    setShow({ ok, err });
    const p = new URLSearchParams(sp.toString());
    p.delete("ok"); p.delete("err");
    router.replace(pathname + (p.toString() ? `?${p}` : ""), { scroll: false });
    const t = setTimeout(() => setShow(null), 4500);
    return () => clearTimeout(t);
  }, [ok, err]); // eslint-disable-line react-hooks/exhaustive-deps
  if (!show) return null;
  return (
    <div className="toast" style={show.err ? { background: "#b3262b" } : undefined} onClick={() => setShow(null)}>
      {show.err ? <AlertTriangle size={18} /> : <CheckCircle2 size={18} color="#3ee08f" />}
      {show.err ?? show.ok}
    </div>
  );
}

export function Modal({ trigger, title, children, triggerClass = "btn btn-primary", wide }: {
  trigger: ReactNode; title: ReactNode; children: ReactNode; triggerClass?: string; wide?: boolean;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button type="button" className={triggerClass} onClick={() => ref.current?.showModal()}>{trigger}</button>
      <dialog ref={ref} className="modal" style={wide ? { width: "min(820px, 94vw)" } : undefined}
        onClick={(e) => { if (e.target === ref.current) ref.current?.close(); }}>
        <div className="modal-head">
          <h3>{title}</h3>
          <button type="button" className="icon-btn" onClick={() => ref.current?.close()} aria-label="Close"><X size={16} /></button>
        </div>
        <div className="modal-body">{children}</div>
      </dialog>
    </>
  );
}

/** Auto-submits a select when it changes (for filters). */
export function AutoSelect({ name, value, options, className = "select sm" }: { name: string; value: string; options: { value: string; label: string }[]; className?: string }) {
  return (
    <select name={name} defaultValue={value} className={className} onChange={(e) => e.currentTarget.form?.requestSubmit()}>
      {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
    </select>
  );
}

export function PrintButton({ label }: { label: string }) {
  return <button type="button" className="btn btn-primary no-print" onClick={() => window.print()}>{label}</button>;
}
