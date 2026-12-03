import type { IDPTab, TextFunction } from "./myIDPTypes";

import { useV1Data } from "@/components/v1/data";
type IDPTabsProps = {
  activeTab: IDPTab;
  onChange: (tab: IDPTab) => void;
  text: TextFunction;
};

export default function IDPTabs({ activeTab, onChange, text }: IDPTabsProps) {
  const { idpTabs } = useV1Data<typeof import("./myIDPData")>();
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
