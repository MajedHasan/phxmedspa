import Link from "next/link";
import { ChevronRight } from "lucide-react";

export function Breadcrumbs({
  items,
  light = false,
}: {
  items: { label: string; href?: string }[];
  light?: boolean;
}) {
  return (
    <nav
      aria-label="Breadcrumb"
      className={`flex flex-wrap items-center gap-2 text-[10px] uppercase tracking-[0.18em] ${
        light ? "text-ivory/65" : "text-muted"
      }`}
    >
      {items.map((item, index) => (
        <span key={`${item.label}-${index}`} className="flex items-center gap-2">
          {index > 0 && (
            <ChevronRight
              className={`h-3 w-3 ${light ? "text-ivory/35" : "text-clay"}`}
              aria-hidden="true"
            />
          )}
          {item.href ? (
            <Link
              href={item.href}
              className={`transition-colors ${
                light ? "hover:text-ivory" : "hover:text-copper"
              }`}
            >
              {item.label}
            </Link>
          ) : (
            <span aria-current="page" className={light ? "text-ivory/90" : "text-ink"}>
              {item.label}
            </span>
          )}
        </span>
      ))}
    </nav>
  );
}
