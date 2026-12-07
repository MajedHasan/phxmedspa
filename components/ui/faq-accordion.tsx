import { Plus } from "lucide-react";
import type { Faq } from "@/lib/treatments";

export function FaqAccordion({
  items,
  className = "",
}: {
  items: Faq[];
  className?: string;
}) {
  return (
    <div className={`divide-y divide-line border-y border-line ${className}`}>
      {items.map((item) => (
        <details key={item.q} className="group">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-6 text-left [&::-webkit-details-marker]:hidden">
            <span className="font-display text-xl leading-snug text-ink sm:text-2xl">
              {item.q}
            </span>
            <span className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-line text-copper transition-transform duration-300 group-open:rotate-45">
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          </summary>
          <div className="max-w-3xl pb-7 pr-8 text-[15px] leading-7 text-muted">
            {item.a}
          </div>
        </details>
      ))}
    </div>
  );
}
