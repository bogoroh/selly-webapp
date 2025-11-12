"use client";

interface SearchTabsProps {
  activeTab: "recent" | "suggestions";
  onTabChange: (tab: "recent" | "suggestions") => void;
}

export const SearchTabs = ({ activeTab, onTabChange }: SearchTabsProps) => {
  const tabs = [
    { id: "recent" as const, label: "Recent" },
    { id: "suggestions" as const, label: "Suggestions" },
  ];

  return (
    <div className='px-[24px] border-b border-search-modal-border-header'>
      <div className='flex pt-4 gap-6 py-[8px] relative'>
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={`text-sm font-medium pb-[8px] transition-colors  ${
              tab.id === "recent" ? "min-w-[76px]" : "min-w-[111px]"
            } ${
              tab.id === activeTab
                ? "text-white"
                : "text-search-modal-text-secondary"
            }`}
          >
            {tab.label}
          </button>
        ))}
        {/* Active tab border - 76px for Recent, 111px for Suggestions from Figma */}
        <div
          className={`absolute bottom-0 h-[2px] bg-search-modal-tab-border transition-all duration-200 ${
            activeTab === "recent"
              ? "left-0 w-[76px]"
              : "left-[100px] w-[111px]"
          }`}
        />
      </div>
    </div>
  );
};
