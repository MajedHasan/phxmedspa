import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "outline" | "light" | "ghost";
type Size = "md" | "lg";

const base =
  "group inline-flex items-center justify-center gap-3 rounded-[2px] font-sans text-[11px] font-medium uppercase tracking-[0.18em] transition-colors duration-300 disabled:cursor-not-allowed disabled:opacity-50";

const variants: Record<Variant, string> = {
  primary:
    "bg-espresso text-ivory hover:bg-copper focus-visible:bg-copper",
  outline:
    "border border-espresso/30 text-espresso hover:border-espresso hover:bg-espresso hover:text-ivory",
  light:
    "bg-ivory text-espresso hover:bg-gold hover:text-espresso",
  ghost:
    "border border-ivory/35 text-ivory hover:border-ivory hover:bg-ivory hover:text-espresso",
};

const sizes: Record<Size, string> = {
  md: "min-h-11 px-6 py-3.5",
  lg: "min-h-13 px-8 py-4",
};

type CommonProps = {
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  size = "md",
  className,
  external,
  ariaLabel,
}: CommonProps & {
  href: string;
  external?: boolean;
  ariaLabel?: string;
}) {
  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={cn(base, variants[variant], sizes[size], className)}
        aria-label={ariaLabel}
      >
        {children}
      </a>
    );
  }

  return (
    <Link
      href={href}
      className={cn(base, variants[variant], sizes[size], className)}
      aria-label={ariaLabel}
    >
      {children}
    </Link>
  );
}

export function Button({
  children,
  variant = "primary",
  size = "md",
  className,
  type = "button",
  disabled,
}: CommonProps & {
  type?: "button" | "submit";
  disabled?: boolean;
}) {
  return (
    <button
      type={type}
      disabled={disabled}
      className={cn(base, variants[variant], sizes[size], className)}
    >
      {children}
    </button>
  );
}
