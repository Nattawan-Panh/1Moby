import Link from "next/link";
import { createIdp } from "@/app/me/actions";
import type { TextFunction } from "./myCompetencyProfileTypes";

type ProfileActionBarProps = {
  text: TextFunction;
};

export default function ProfileActionBar({ text }: ProfileActionBarProps) {
  return (
    <div className="competency-profile-action-bar">
      <form action={createIdp} style={{ display: "contents" }}>
        <input type="hidden" name="ai" value="1" />
        <button className="btn primary" type="submit">
          + {text({ th: "Create IDP", en: "Create IDP" })}
        </button>
      </form>
      <Link className="btn secondary" href="/me/idp">
        ▣ {text({ th: "View IDP", en: "View IDP" })}
      </Link>
      <Link className="btn secondary" href="/me/learning?tab=recommended">
        ◇ {text({ th: "View Recommended Courses", en: "View Recommended Courses" })}
      </Link>
      <button className="btn secondary" type="button" onClick={() => window.print()}>
        ⬇ {text({ th: "Export Result", en: "Export Result" })}
      </button>
    </div>
  );
}
