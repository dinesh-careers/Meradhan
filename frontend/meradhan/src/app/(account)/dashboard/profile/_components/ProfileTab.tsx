"use client";

import React, { useRef, useEffect } from "react";

interface TabsProps {
  tabs: string[];
  active?: string;
  onChange?: (tab: string, index: number) => void;
  className?: string;
}

export const ProfileTabs: React.FC<TabsProps> = ({
  tabs,
  active,
  onChange,
  className,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const handleTabClick = (tab: string, index: number) => {
    onChange?.(tab, index);

    // Scroll clicked tab into center
    const tabElement = tabRefs.current[index];
    if (tabElement) {
      tabElement.scrollIntoView({
        behavior: "smooth",
        inline: "center",
        block: "nearest",
      });
    }
  };

  // Optional: Auto-center active tab on load
  useEffect(() => {
    const index = tabs.indexOf(active || "");
    if (index !== -1) {
      const tabElement = tabRefs.current[index];
      if (tabElement) {
        tabElement.scrollIntoView({
          behavior: "smooth",
          inline: "center",
          block: "nearest",
        });
      }
    }
  }, [active, tabs]);

  return (
    <div ref={containerRef} className="w-full overflow-x-auto scrollbar-hide">
      <div
        className={`relative flex justify-start items-center gap-5 border-border border-b-[3px] min-w-[710px] w-full  text-sm font-semibold text-muted-foreground text-nowrap select-none ${
          className || ""
        }`}
      >
        {tabs.map((tab, i) => (
          <button
            type="button"
            role="tab"
            key={tab}
            ref={(el) => {
              tabRefs.current[i] = el;
            }}
            onClick={() => handleTabClick(tab, i)}
            className={`py-2 cursor-pointer transition-all duration-200 -mb-[3px] border-b-[3px] bg-transparent border-x-0 border-t-0 ${
              active === tab
                ? "text-primary border-primary"
                : "border-transparent hover:text-primary"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>
    </div>
  );
};
