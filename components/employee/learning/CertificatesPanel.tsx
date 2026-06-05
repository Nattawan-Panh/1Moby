import Link from "next/link";
import type { TextFunction } from "./myLearningTypes";

type CertificatesPanelProps = {
  text: TextFunction;
};

export default function CertificatesPanel({ text }: CertificatesPanelProps) {
  return (
    <section className="card my-learning-side-card my-learning-certificate-panel">
      <div className="my-learning-side-header row">
        <h2>🏅 {text({ th: "Certificate", en: "Certificates" })}</h2>
        <Link href="/employee/learning/certificate">{text({ th: "ดูทั้งหมด", en: "View All" })}</Link>
      </div>

      <div className="my-learning-certificate-preview">
        <div className="my-learning-certificate-image">Certificate</div>
        <div>
          <strong>2 {text({ th: "Certificates ที่ได้รับ", en: "Certificates Earned" })}</strong>
          <p>{text({ th: "เก็บสะสมผลงานการเรียนรู้ของคุณ", en: "Keep up the great learning work." })}</p>
        </div>
      </div>

      <Link className="my-learning-outline-button full" href="/employee/learning/certificate">
        {text({ th: "ดู Certificate", en: "View Certificate" })}
      </Link>
    </section>
  );
}
