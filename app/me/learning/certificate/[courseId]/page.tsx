import { notFound } from "next/navigation";
import { and, eq } from "drizzle-orm";
import { db, schema } from "@/db";
import { requireUser } from "@/lib/session";
import { fullName } from "@/components/ui";
import CertificateView from "@/components/v1/nested/CertificateView";

export default async function CertificatePage({ params }: { params: Promise<{ courseId: string }> }) {
  const user = await requireUser();
  const { courseId } = await params;
  const cert = await db.query.certificates.findFirst({ where: and(eq(schema.certificates.userId, user.id), eq(schema.certificates.courseId, courseId)), with: { course: true } });
  if (!cert) notFound();
  const e = await db.query.enrollments.findFirst({ where: and(eq(schema.enrollments.userId, user.id), eq(schema.enrollments.courseId, courseId)) });
  return (
    <CertificateView
      courseId={courseId}
      courseTitle={{ th: cert.course.titleTh || cert.course.title, en: cert.course.title }}
      name={`${user.prefix ? `${user.prefix} ` : ""}${fullName(user)}`}
      issuedAt={cert.issuedAt.toISOString()}
      score={e?.posttestBest ?? null}
      code={cert.code}
    />
  );
}
