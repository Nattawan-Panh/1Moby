import Link from "next/link";
import type { LocalizedText, TextFunction } from "./myIDPTypes";
import { useV1Data, type V1Any } from "@/components/v1/data";

type IDPAction = { href: string; icon: string; title: LocalizedText; detail: LocalizedText; tone: string };

type IDPActionBarProps = {
  text: TextFunction;
};


export default function IDPActionBar({ text }: IDPActionBarProps) {
  const { idpActions } = useV1Data<V1Any>();
  const actions = idpActions as IDPAction[];
  return (
    <section className="card my-idp-action-bar">
      {actions.map((action) => (
        <Link key={action.href} href={action.href} className="my-idp-action-item">
          <span className={`my-idp-action-icon my-idp-tone-${action.tone}`}>{action.icon}</span>

          <div>
            <strong>{text(action.title)}</strong>
            <p>{text(action.detail)}</p>
          </div>
        </Link>
      ))}
    </section>
  );
}
