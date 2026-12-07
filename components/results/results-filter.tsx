"use client";

import { useState } from "react";
import { resultImages, type ResultCategory } from "@/lib/results";
import { ResultGallery } from "@/components/ui/result-gallery";
import { cn } from "@/lib/utils";

const categories: ("All" | ResultCategory)[] = [
  "All",
  "Lips",
  "Facial balance",
  "Neuromodulators",
  "PRF & PRP",
];

export function ResultsFilter() {
  const [active, setActive] = useState<(typeof categories)[number]>("All");
  const filtered =
    active === "All" ? resultImages : resultImages.filter((image) => image.category === active);

  return (
    <div>
      <div className="sticky top-[76px] z-30 -mx-6 mb-10 border-y border-line bg-porcelain/95 px-6 backdrop-blur md:top-[86px] md:mx-0 md:px-0">
        <div className="hide-scrollbar flex gap-6 overflow-x-auto py-4">
          {categories.map((category) => {
            const count =
              category === "All"
                ? resultImages.length
                : resultImages.filter((image) => image.category === category).length;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActive(category)}
                className={cn(
                  "shrink-0 text-[10px] uppercase tracking-[0.16em] transition-colors",
                  active === category ? "text-copper" : "text-muted hover:text-espresso",
                )}
                aria-pressed={active === category}
              >
                {category}
                <span className="ml-1.5 text-[9px] text-clay">{String(count).padStart(2, "0")}</span>
              </button>
            );
          })}
        </div>
      </div>
      <ResultGallery images={filtered} />
    </div>
  );
}
