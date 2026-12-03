import AssessmentItemCard from "./AssessmentItemCard";
import type { AssessmentItem, TextFunction } from "./myAssessmentTypes";

type AssessmentSectionProps = {
  text: TextFunction;
  item: AssessmentItem;
};

export default function AssessmentSection({ text, item }: AssessmentSectionProps) {
  return (
    <section className="my-assessment-section">
      <div className="my-assessment-section-header">
        <h2>{text(item.categoryTitle)}</h2>
        <p>{text(item.categoryDescription)}</p>
      </div>

      <AssessmentItemCard text={text} item={item} />
    </section>
  );
}
