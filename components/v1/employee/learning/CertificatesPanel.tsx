import Link from "next/link";
import type { TextFunction } from "./myLearningTypes";
import { useV1Data, type V1Any } from "@/components/v1/data";

type CertificatesPanelProps = {
  text: TextFunction;
};

export default function CertificatesPanel({ text }: CertificatesPanelProps) {
  const { certificateInfo } = useV1Data<V1Any>();
  const { count, latestHref } = certificateInfo as { count: number; latestHref: string | null };
  return (
    <section className="card my-learning-side-card my-learning-certificate-panel">
      <div className="my-learning-side-header row">
        <h2>🏅 {text({ th: "Certificate", en: "Certificates" })}</h2>
        <Link href="/me/learning/history">{text({ th: "ดูทั้งหมด", en: "View All" })}</Link>
      </div>

      <div className="my-learning-certificate-preview">
        <div className="my-learning-certificate-image">Certificate</div>
        <div>
          <strong>{count} {text({ th: "Certificates ที่ได้รับ", en: "Certificates Earned" })}</strong>
          <p>{text({ th: "เก็บสะสมผลงานการเรียนรู้ของคุณ", en: "Keep up the great learning work." })}</p>
        </div>
      </div>

      {latestHref ? (
        <Link className="my-learning-outline-button full" href={latestHref}>
          {text({ th: "ดู Certificate", en: "View Certificate" })}
        </Link>
      ) : (
        <Link className="my-learning-outline-button full" href="/me/learning?tab=recommended">
          {text({ th: "เรียนให้จบเพื่อรับ Certificate", en: "Complete a course to earn one" })}
        </Link>
      )}
    </section>
  );
}
