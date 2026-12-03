"use client";

import Link from "next/link";
import { useState } from "react";
import { useLanguage } from "@/components/v1/providers";

export type CertificateViewProps = {
  courseId: string;
  courseTitle: { th: string; en: string };
  name: string;
  issuedAt: string;
  score: number | null;
  code: string;
};

export default function CertificateView({ courseId, courseTitle, name, issuedAt, score, code }: CertificateViewProps) {
  const { language, text } = useLanguage();
  const localizedCourseTitle = text(courseTitle);
  const [studentName, setStudentName] = useState(name);
  const parsed = new Date(issuedAt);
  const localizedDate = parsed.toLocaleDateString(language === "th" ? "th-TH" : "en-GB", { day: "numeric", month: "long", year: "numeric" });
  function updateName(value: string) {
    setStudentName(value);
  }

  function printCertificate() {
    const certificate = document.querySelector<HTMLElement>(".certificate-paper");
    if (!certificate) return;

    // Print from an isolated iframe, so the app sidebar/header cannot appear.
    const frame = document.createElement("iframe");
    frame.setAttribute("title", "Certificate print preview");
    frame.style.position = "fixed";
    frame.style.width = "0";
    frame.style.height = "0";
    frame.style.border = "0";
    frame.style.opacity = "0";
    document.body.appendChild(frame);

    const doc = frame.contentDocument;
    if (!doc) {
      frame.remove();
      return;
    }

    const sharedStyles = Array.from(
      document.querySelectorAll('style, link[rel="stylesheet"]')
    )
      .map((node) => node.outerHTML)
      .join("\n");

    doc.open();
    doc.write(`<!DOCTYPE html>
<html lang="${language}">
<head>
<meta charset="utf-8" />
<base href="${document.baseURI}" />
<title>1Moby Certificate</title>
${sharedStyles}
<style>
  @page { size: A4 landscape; margin: 0; }
  html, body { width: 297mm !important; height: 210mm !important; margin: 0 !important; padding: 0 !important; overflow: hidden !important; background: #fff !important; }
  .certificate-paper, .certificate-paper * { visibility: visible !important; }
  .certificate-paper {
    position: static !important; display: block !important;
    width: 297mm !important; height: 210mm !important;
    margin: 0 !important; padding: 8mm !important;
    box-sizing: border-box !important; box-shadow: none !important;
    border: 6px solid #0b4dbb !important;
    background: white !important; break-inside: avoid !important;
    -webkit-print-color-adjust: exact !important;
    print-color-adjust: exact !important;
  }
  .certificate-inner { height: 100% !important; min-height: 0 !important; box-sizing: border-box !important; }
</style>
</head>
<body>${certificate.outerHTML}</body>
</html>`);
    doc.close();

    const printWindow = frame.contentWindow;
    if (!printWindow) {
      frame.remove();
      return;
    }

    const cleanup = () => {
      window.setTimeout(() => frame.remove(), 1000);
    };
    printWindow.addEventListener("afterprint", cleanup, { once: true });

    // Wait for the iframe document to finish rendering before printing.
    window.setTimeout(() => {
      printWindow.focus();
      printWindow.print();
    }, 350);
  }

  return (
    <div className="certificate-page">
      {/* ส่วนหัวเว็บไซต์ ไม่แสดงตอนพิมพ์ */}
      <div className="certificate-toolbar">
        <div>
          <Link href="/me/learning">
            {text({ th: "การเรียนของฉัน", en: "My Learning" })}
          </Link>

          <span> / {text({ th: "ใบประกาศนียบัตร", en: "Certificate" })}</span>

          <h1>{text({ th: "ใบประกาศนียบัตรของฉัน", en: "My Certificate" })}</h1>

          <p>
            {text({ th: "ยินดีด้วย! คุณผ่านการประเมินหลังเรียนเรียบร้อยแล้ว", en: "Congratulations! You have successfully completed the final assessment." })}
          </p>
        </div>

        <button
          type="button"
          className="certificate-button primary"
          onClick={printCertificate}
        >
          {text({ th: "พิมพ์ / บันทึกเป็น PDF", en: "Print / Save as PDF" })}
        </button>
      </div>

      {/* ช่องกรอกชื่อผู้เรียน */}
      <div className="certificate-settings">
        <label htmlFor="student-name">
          {text({ th: "ชื่อบนใบประกาศนียบัตร", en: "Name on Certificate" })}
        </label>

        <input
          id="student-name"
          type="text"
          value={studentName}
          onChange={(event) => updateName(event.target.value)}
          placeholder={text({ th: "กรอกชื่อและนามสกุล", en: "Enter your full name" })}
          maxLength={100}
        />
      </div>

      {/* ใบประกาศ A4 แนวนอน */}
      <div className="certificate-paper">
        <div className="certificate-inner">
          <div className="certificate-logo">
            <img src="/images/logo-1moby-blue.png" alt="1MOBY" style={{ height: 56 }} />
          </div>

          <div className="certificate-subtitle">
            {text({ th: "ระบบประเมินสมรรถนะและการเรียนรู้", en: "COMPETENCY ASSESSMENT & LMS" })}
          </div>

          <div className="certificate-divider" />

          <h2>{text({ th: "ใบประกาศนียบัตร", en: "CERTIFICATE" })}</h2>
          <h3>{text({ th: "รับรองการสำเร็จหลักสูตร", en: "OF COMPLETION" })}</h3>

          <p className="certificate-small">
            {text({ th: "ใบประกาศนียบัตรนี้มอบให้แก่", en: "This certificate is proudly presented to" })}
          </p>

          <div className="certificate-name">
            {studentName.trim() || "Employee"}
          </div>

          <p className="certificate-small">
            {text({ th: "เพื่อรับรองการสำเร็จหลักสูตร", en: "For successfully completing the course" })}
          </p>

          <div className="certificate-course">
            {localizedCourseTitle}
          </div>

          <p className="certificate-description">
            {text({ th: "เพื่อรับรองการผ่านการประเมินการเรียนรู้ และแสดงให้เห็นถึงความรู้และทักษะที่ได้รับ", en: "In recognition of successful completion of the learning assessment and demonstration of knowledge and skills." })}
          </p>

          <div className="certificate-score">
            {text({ th: "คะแนนประเมินหลังเรียน:", en: "Final Assessment Score:" })} {score ?? "-"}%
          </div>

          <div className="certificate-bottom">
            <div className="certificate-info">
              <strong>{localizedDate}</strong>
              <span>{text({ th: "วันที่ออกใบประกาศนียบัตร", en: "Date of Issue" })}</span>
            </div>

            <div className="certificate-seal">
              ★
            </div>

            <div className="certificate-info">
              <strong>1MOBY</strong>
              <span>{text({ th: "รหัสใบประกาศ", en: "Certificate ID" })} {code}</span>
            </div>
          </div>
        </div>
      </div>

      {/* ปุ่มด้านล่าง */}
      <div className="certificate-actions">
        <Link
          className="certificate-button secondary"
          href={`/me/learning/course/${courseId}`}
        >
          {text({ th: "← กลับไปที่หลักสูตร", en: "← Back to Course" })}
        </Link>

        <Link
          className="certificate-button primary"
          href="/me/learning"
        >
          {text({ th: "การเรียนของฉัน", en: "My Learning" })}
        </Link>
      </div>

      <style jsx global>{`
        /* =====================================
           GENERAL
        ===================================== */

        .certificate-page {
          width: 100%;
          min-width: 0;
          padding: 20px;
          box-sizing: border-box;
        }

        .certificate-toolbar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 20px;
          margin-bottom: 24px;
        }

        .certificate-toolbar a {
          color: #006bff;
          text-decoration: none;
        }

        .certificate-toolbar h1 {
          margin: 12px 0;
          font-size: 28px;
        }

        .certificate-toolbar p {
          color: #64748b;
        }

        /* =====================================
           NAME INPUT
        ===================================== */

        .certificate-settings {
          display: flex;
          align-items: center;
          gap: 16px;
          padding: 20px;
          margin-bottom: 24px;
          background: white;
          border: 1px solid #e2e8f0;
          border-radius: 12px;
        }

        .certificate-settings label {
          font-weight: 600;
        }

        .certificate-settings input {
          flex: 1;
          min-width: 0;
          padding: 12px;
          border: 1px solid #cbd5e1;
          border-radius: 8px;
          font: inherit;
        }

        /* =====================================
           A4 LANDSCAPE CERTIFICATE
           297mm x 210mm
        ===================================== */

        .certificate-paper {
          width: 100%;
          max-width: 297mm;
          aspect-ratio: 297 / 210;

          box-sizing: border-box;
          margin: 20px auto;
          padding: 8mm;

          background: white;
          border: 6px solid #0b4dbb;

          box-shadow: 0 12px 35px rgba(0, 0, 0, 0.08);
        }

        .certificate-inner {
          width: 100%;
          height: 100%;
          min-height: 0;

          box-sizing: border-box;
          padding: 8mm 12mm;

          border: 2px solid #d4af37;
          text-align: center;

          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: space-between;

          background: white;
        }

        /* =====================================
           CERTIFICATE CONTENT
        ===================================== */

        .certificate-logo {
          color: #0b4dbb;
          font-size: 32px;
          font-weight: 900;
          letter-spacing: 3px;
          line-height: 1.2;
        }

        .certificate-subtitle {
          margin-top: 4px;
          color: #64748b;
          font-size: 12px;
          letter-spacing: 3px;
        }

        .certificate-divider {
          width: 110px;
          height: 3px;
          flex-shrink: 0;
          margin: 12px auto;
          background: #d4af37;
        }

        .certificate-inner h2 {
          margin: 0;
          color: #0b4dbb;
          font-size: 42px;
          letter-spacing: 1px;
          line-height: 1.2;
        }

        .certificate-inner h3 {
          margin: 4px 0 12px;
          color: #475569;
          font-size: 18px;
          letter-spacing: 1px;
          line-height: 1.2;
        }

        .certificate-small {
          margin: 6px 0;
          color: #64748b;
          font-size: 15px;
          line-height: 1.4;
        }

        .certificate-name {
          width: 80%;
          margin: 10px 0;
          padding-bottom: 8px;

          border-bottom: 1px solid #d4af37;

          color: #17243b;
          font-size: 30px;
          font-weight: 700;
          line-height: 1.3;

          overflow-wrap: anywhere;
        }

        .certificate-course {
          margin: 10px 0;
          color: #0b4dbb;
          font-size: 24px;
          font-weight: 700;
          line-height: 1.3;
        }

        .certificate-description {
          max-width: 600px;
          margin: 10px auto;
          color: #64748b;
          font-size: 14px;
          line-height: 1.5;
        }

        .certificate-score {
          display: inline-block;
          padding: 9px 20px;
          background: #eff6ff;
          border-radius: 30px;
          color: #0b4dbb;
          font-size: 14px;
          font-weight: 700;
        }

        /* =====================================
           BOTTOM SECTION
        ===================================== */

        .certificate-bottom {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          gap: 20px;

          width: 100%;
          margin-top: 16px;
        }

        .certificate-info {
          display: flex;
          flex-direction: column;
          min-width: 150px;
        }

        .certificate-info strong {
          padding-bottom: 8px;
          border-bottom: 1px solid #94a3b8;
          font-size: 14px;
        }

        .certificate-info span {
          margin-top: 8px;
          color: #64748b;
          font-size: 12px;
        }

        .certificate-seal {
          display: flex;
          align-items: center;
          justify-content: center;

          width: 65px;
          height: 65px;
          flex-shrink: 0;

          border: 3px solid #d4af37;
          border-radius: 50%;

          color: #d4af37;
          font-size: 32px;
        }

        /* =====================================
           BUTTONS
        ===================================== */

        .certificate-actions {
          display: flex;
          justify-content: center;
          gap: 12px;
          margin-top: 24px;
        }

        .certificate-button {
          display: inline-block;
          padding: 12px 20px;

          border: none;
          border-radius: 8px;

          cursor: pointer;
          text-decoration: none;
          font-size: 14px;
          font-weight: 600;
          text-align: center;
        }

        .certificate-button.primary {
          background: #006bff;
          color: white;
        }

        .certificate-button.secondary {
          background: #eff6ff;
          color: #006bff;
        }

        .certificate-message {
          max-width: 650px;
          margin: 80px auto;
          padding: 40px;

          background: white;
          border: 1px solid #e2e8f0;
          border-radius: 16px;
          text-align: center;
        }

        .certificate-message p {
          margin: 20px 0;
          color: #64748b;
        }

        /* =====================================
           SMALL SCREEN
        ===================================== */

        @media screen and (max-width: 1200px) {
          .certificate-page {
            overflow-x: auto;
          }

          .certificate-toolbar,
          .certificate-settings {
            min-width: 0;
          }
        }

        @media screen and (max-width: 750px) {
          .certificate-toolbar,
          .certificate-settings {
            flex-direction: column;
            align-items: stretch;
          }

          .certificate-actions {
            flex-wrap: wrap;
          }
        }

        /* =====================================
           PRINT: A4 LANDSCAPE / ONE PAGE
        ===================================== */

        @media print {
          @page {
            size: A4 landscape;
            margin: 0;
          }

          html,
          body {
            width: 297mm !important;
            height: 210mm !important;
            margin: 0 !important;
            padding: 0 !important;
            background: white !important;
          }

          /*
            ซ่อนทุกอย่างในหน้าเว็บ
            ยกเว้น Certificate
          */

          body * {
            visibility: hidden !important;
          }

          .certificate-paper,
          .certificate-paper * {
            visibility: visible !important;
          }

          /*
            ย้ายใบประกาศออกจาก Layout หลัก
            เพื่อไม่ให้ Sidebar บีบความกว้าง
          */

          .certificate-paper {
            position: fixed !important;
            top: 0 !important;
            left: 0 !important;

            width: 297mm !important;
            height: 210mm !important;

            margin: 0 !important;
            padding: 8mm !important;

            box-sizing: border-box !important;

            border: 6px solid #0b4dbb !important;
            background: white !important;
            box-shadow: none !important;

            break-inside: avoid !important;
            page-break-inside: avoid !important;
          }

          .certificate-inner {
            width: 100% !important;
            height: 100% !important;
            min-height: 0 !important;

            padding: 8mm 12mm !important;
            box-sizing: border-box !important;
          }

          /*
            ป้องกันเนื้อหาเกินหน้ากระดาษ
          */

          .certificate-divider {
            margin: 8px auto !important;
          }

          .certificate-inner h2 {
            font-size: 38px !important;
          }

          .certificate-inner h3 {
            margin: 4px 0 8px !important;
          }

          .certificate-name {
            margin: 8px 0 !important;
            font-size: 28px !important;
          }

          .certificate-course {
            margin: 8px 0 !important;
            font-size: 23px !important;
          }

          .certificate-description {
            margin: 8px auto !important;
          }

          .certificate-bottom {
            margin-top: 12px !important;
          }

          .certificate-toolbar,
          .certificate-settings,
          .certificate-actions {
            display: none !important;
          }

          /*
            ให้สีพื้นหลังและกรอบแสดงตอนพิมพ์
          */

          .certificate-paper {
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }
        }
      `}</style>
    </div>
  );
}
