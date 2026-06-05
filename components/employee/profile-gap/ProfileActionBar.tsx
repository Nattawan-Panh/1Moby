import Link from "next/link";
import type { TextFunction } from "./myCompetencyProfileTypes";

type ProfileActionBarProps = {
  text: TextFunction;
};

export default function ProfileActionBar({ text }: ProfileActionBarProps) {
  return (
    <div className="competency-profile-action-bar">
      <Link className="btn primary" href="/employee/idp">
        + {text({ th: "Create IDP", en: "Create IDP" })}
      </Link>
      <Link className="btn secondary" href="/employee/idp">
        ▣ {text({ th: "View IDP", en: "View IDP" })}
      </Link>
      <Link className="btn secondary" href="/employee/learning">
        ◇ {text({ th: "View Recommended Courses", en: "View Recommended Courses" })}
      </Link>
      <button className="btn secondary" type="button">
        ⬇ {text({ th: "Export Result", en: "Export Result" })}
      </button>
    </div>
  );
}
