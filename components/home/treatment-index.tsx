"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { treatments } from "@/lib/treatments";
import { cn } from "@/lib/utils";

export function TreatmentIndex() {
  const [activeSlug, setActiveSlug] = useState(treatments[0].slug);
  const active = treatments.find((t) => t.slug === activeSlug) ?? treatments[0];

  return (
    <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
      <div className="lg:col-span-7">
        <div className="border-t border-line">
          {treatments.map((treatment, index) => {
            const isActive = treatment.slug === activeSlug;
            return (
              <Link
                key={treatment.slug}
                href={treatment.href}
                onMouseEnter={() => setActiveSlug(treatment.slug)}
                onFocus={() => setActiveSlug(treatment.slug)}
                className={cn(
                  "group grid grid-cols-[2.5rem_1fr_auto] items-center gap-3 border-b border-line py-5 transition-colors sm:grid-cols-[3.5rem_1fr_auto_auto] sm:gap-5 sm:py-6",
                  isActive ? "text-copper" : "text-ink hover:text-copper",
                )}
              >
                <span
                  className={cn(
                    "text-[10px] tracking-[0.18em]",
                    isActive ? "text-copper" : "text-clay",
                  )}
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span>
                  <span className="block font-display text-2xl leading-tight sm:text-[1.75rem]">
                    {treatment.navName}
                  </span>
                  <span className="mt-1 block text-[10px] uppercase tracking-[0.16em] text-muted">
                    {treatment.eyebrow}
                  </span>
                </span>
                <span className="hidden text-[10px] uppercase tracking-[0.14em] text-muted sm:block">
                  From {treatment.pricing[0].price}
                </span>
                <ArrowUpRight
                  className={cn(
                    "h-4 w-4 transition-transform duration-300",
                    isActive ? "translate-x-0 text-copper" : "text-clay group-hover:-translate-y-0.5 group-hover:translate-x-0.5",
                  )}
                  aria-hidden="true"
                />
              </Link>
            );
          })}
        </div>
        <p className="mt-5 text-[11px] text-muted">
          Pricing shown is published by Phoenix Medspa; final cost is confirmed
          after assessment.
        </p>
      </div>

      <div className="hidden lg:col-span-5 lg:block">
        <div className="sticky top-32">
          <Link
            href={active.href}
            className="group block"
            aria-label={`Explore ${active.name}`}
          >
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-sand">
              {active.image ? (
                <Image
                  src={active.image.src}
                  alt={active.image.alt}
                  fill
                  sizes="(max-width: 1024px) 40vw, 440px"
                  className="object-cover transition-transform duration-[900ms] group-hover:scale-[1.03]"
                />
              ) : (
                <div className="flex h-full flex-col justify-between bg-plum p-8 text-ivory">
                  <span className="font-display text-[6rem] leading-none text-ivory/15">
                    {active.category === "Skin" ? "Skin" : active.category === "Contour" ? "Form" : "Care"}
                  </span>
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.2em] text-gold">
                      {active.eyebrow}
                    </p>
                    <p className="mt-4 font-display text-4xl leading-tight">
                      {active.navName}
                    </p>
                  </div>
                </div>
              )}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-espresso/75 via-espresso/20 to-transparent p-6 pt-20">
                <p className="text-[10px] uppercase tracking-[0.18em] text-ivory/70">
                  {active.category}
                </p>
                <p className="mt-1 font-display text-2xl text-ivory">{active.navName}</p>
              </div>
            </div>
          </Link>
          <div className="border border-t-0 border-line bg-porcelain p-6">
            <p className="text-sm leading-6 text-muted">{active.standfirst}</p>
            <div className="mt-5 flex items-center justify-between border-t border-line pt-4">
              <span className="text-[10px] uppercase tracking-[0.16em] text-espresso">
                {active.pricing[0].label} · {active.pricing[0].price}
              </span>
              <Link
                href={active.href}
                className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.16em] text-copper hover:text-espresso"
              >
                Explore
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="lg:hidden">
        <Link
          href="/treatments"
          className="group inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.18em] text-espresso transition-colors hover:text-copper"
        >
          <span className="link-underline">View the full treatment menu</span>
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
