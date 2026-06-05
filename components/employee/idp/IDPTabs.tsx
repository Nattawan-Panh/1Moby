import { idpTabs } from "./myIDPData";
import type { IDPTab, TextFunction } from "./myIDPTypes";

type IDPTabsProps = {
  activeTab: IDPTab;
  onChange: (tab: IDPTab) => void;
  text: TextFunction;
};

export default function IDPTabs({ activeTab, onChange, text }: IDPTabsProps) {
  return (
    <div className="my-idp-tabs" role="tablist" aria-label="IDP tabs">
      {idpTabs.map((tab) => (
        <button
          key={tab.id}
          className={activeTab === tab.id ? "active" : ""}
          type="button"
          onClick={() => onChange(tab.id)}
        >
          {text(tab.label)}
        </button>
      ))}
    </div>
  );
}
