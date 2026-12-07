import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";

const prices = [
  ["Botox", "$9.99 / unit"],
  ["Dysport", "$3.33 / unit"],
  ["Daxxify", "$9.99 / unit"],
  ["Lip filler", "$399 / $699"],
  ["Cheek or jawline filler", "$749"],
  ["PRP/PRF microneedling", "$350 – $499"],
  ["PRF EZ Gel", "$450"],
  ["BioRePeel", "$199"],
];

export function HomePricing() {
  return (
    <section className="bg-porcelain py-20 md:py-28">
      <div className="container-luxe grid gap-12 md:grid-cols-12 md:gap-16">
        <Reveal className="md:col-span-5">
          <p className="eyebrow mb-6">Pricing</p>
          <h2 className="display-lg text-ink">
            Published pricing.{" "}
            <em className="font-light italic text-copper">No surprise at checkout.</em>
          </h2>
          <p className="body-lg mt-6 max-w-md text-muted">
            Cost is part of informed consent. We publish our per-unit and
            per-area pricing, confirm the plan in your consultation, and explain
            what is — and is not — included before treatment.
          </p>
          <p className="mt-4 max-w-md text-xs leading-5 text-muted">
            The amount of product needed varies by anatomy and goal. A unit price
            is not a quote for a full treatment.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              href="/book-now"
              className="group inline-flex min-h-12 items-center gap-3 bg-espresso px-6 text-[10px] uppercase tracking-[0.18em] text-ivory transition-colors hover:bg-copper"
            >
              Book a consultation
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/specials"
              className="text-[10px] uppercase tracking-[0.18em] text-espresso underline decoration-line underline-offset-4 hover:text-copper"
            >
              See current offers
            </Link>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="md:col-span-6 md:col-start-7">
          <div className="border-y border-line">
            {prices.map(([label, price]) => (
              <div
                key={label}
                className="flex items-baseline justify-between gap-6 border-b border-line/70 py-4 last:border-b-0"
              >
                <span className="font-display text-xl text-ink">{label}</span>
                <span className="text-right text-sm tabular-nums text-copper">{price}</span>
              </div>
            ))}
          </div>
          <p className="mt-5 text-[10px] leading-5 text-muted">
            Prices as published by Phoenix Medspa (November 2026) and confirmed
            at booking. Some treatment plans require multiple sessions or
            syringes; your clinician will provide a total before you proceed.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
