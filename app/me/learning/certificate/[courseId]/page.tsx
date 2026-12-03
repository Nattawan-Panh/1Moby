import { notFound } from "next/navigation";
import { and, eq } from "drizzle-orm";
import { db, schema } from "@/db";
import { getLang, requireUser } from "@/lib/session";
import { tr } from "@/lib/i18n";
import { fmtDate, fullName, PageHead } from "@/components/ui";
import { PrintButton } from "@/components/client";

export default async function CertificatePage({ params }: { params: Promise<{ courseId: string }> }) {
  const user = await requireUser();
  const lang = await getLang();
  const t = tr(lang);
  const { courseId } = await params;
  const cert = await db.query.certificates.findFirst({ where: and(eq(schema.certificates.userId, user.id), eq(schema.certificates.courseId, courseId)), with: { course: true } });
  if (!cert) notFound();
  return (
    <>
      <PageHead crumbs={[{ label: t("การเรียนของฉัน", "My Learning"), href: "/me/learning?tab=done" }, { label: "Certificate" }]} title={cert.course.title} actions={<PrintButton label={t("พิมพ์ / บันทึก PDF", "Print / Save as PDF")} />} />
      <div className="certificate" style={{ maxWidth: 980, margin: "0 auto", width: "100%" }}>
        <img src="/logo-1moby-blue.png" alt="1MOBY" style={{ width: 200, margin: "0 auto" }} />
        <h2>CERTIFICATE OF COMPLETION</h2>
        <p className="muted">This is to certify that</p>
        <div className="name">{user.prefix ? `${user.prefix} ` : ""}{fullName(user)}</div>
        <p className="muted">has successfully completed the course</p>
        <h3 style={{ fontSize: 24, color: "var(--primary)" }}>{cert.course.title}</h3>
        <p className="small muted">Issued on {fmtDate(cert.issuedAt, "en")} · Certificate ID {cert.code}</p>
        <div className="row" style={{ justifyContent: "space-around", marginTop: 30 }}>
          <div className="center"><div style={{ borderTop: "1px solid #c3cad6", width: 200, paddingTop: 6 }} className="small">People Excellence Team</div></div>
          <div className="center"><div style={{ borderTop: "1px solid #c3cad6", width: 200, paddingTop: 6 }} className="small">1Moby Co., Ltd.</div></div>
        </div>
      </div>
    </>
  );
}
