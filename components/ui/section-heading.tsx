import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  intro,
  link,
  align = "left",
  light = false,
  className,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  intro?: string;
  link?: { label: string; href: string };
  align?: "left" | "center";
  light?: boolean;
  className?: string;
}) {
  return (
    <Reveal
      className={cn(
        "grid gap-6 md:grid-cols-12 md:items-end",
        align === "center" && "text-center md:block",
        className,
      )}
    >
      <div className={cn("md:col-span-8", align === "center" && "md:mx-auto md:max-w-2xl")}>
        {eyebrow && (
          <p className={cn("eyebrow mb-5", light && "eyebrow-light")}>{eyebrow}</p>
        )}
        <h2
          className={cn(
            "display-lg",
            light ? "text-ivory" : "text-ink",
            align === "center" && "mx-auto",
          )}
        >
          {title}
        </h2>
        {intro && (
          <p
            className={cn(
              "body-lg mt-6 max-w-2xl",
              light ? "text-ivory/70" : "text-muted",
              align === "center" && "mx-auto",
            )}
          >
            {intro}
          </p>
        )}
      </div>
      {link && (
        <div className="md:col-span-4 md:flex md:justify-end">
          <Link
            href={link.href}
            className={cn(
              "group inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.18em] transition-colors",
              light ? "text-ivory/80 hover:text-ivory" : "text-espresso hover:text-copper",
            )}
          >
            <span className="link-underline">{link.label}</span>
            <ArrowUpRight
              className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>
      )}
    </Reveal>
  );
}
