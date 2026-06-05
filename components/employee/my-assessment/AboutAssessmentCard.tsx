import type { TextFunction } from "./myAssessmentTypes";

type AboutAssessmentCardProps = {
  text: TextFunction;
};

export default function AboutAssessmentCard({ text }: AboutAssessmentCardProps) {
  return (
    <section className="my-assessment-about-card">
      <div className="my-assessment-about-icon">i</div>

      <div>
        <h2>{text({ th: "About This Assessment", en: "About This Assessment" })}</h2>
        <p>
          {text({
            th: "Complete all assigned assessments before the due date. Your results will help you and your organization understand strengths and areas for development.",
            en: "Complete all assigned assessments before the due date. Your results will help you and your organization understand strengths and areas for development.",
          })}
        </p>
      </div>

      <button type="button">
        {text({ th: "Learn more", en: "Learn more" })} ›
      </button>
    </section>
  );
}
