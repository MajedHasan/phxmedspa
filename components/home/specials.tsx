import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";

const offers = [
  {
    title: "20 free units of tox",
    detail: "With one syringe of filler.",
  },
  {
    title: "50 free units of tox",
    detail: "With two syringes of filler.",
  },
  {
    title: "PRP microneedling under-eye",
    detail: "$250 · published December offer.",
  },
  {
    title: "PRF EZ Gel",
    detail: "$350 · published December offer.",
  },
];

export function HomeSpecials() {
  return (
    <section className="border-y border-line bg-sand/70 py-14 md:py-16">
      <div className="container-luxe grid gap-10 md:grid-cols-12 md:items-center">
        <Reveal className="md:col-span-4">
          <p className="eyebrow mb-4">Current offers</p>
          <h2 className="display-md text-ink">
            This month at{" "}
            <em className="font-light italic text-copper">Phoenix Medspa</em>.
          </h2>
          <Link
            href="/specials"
            className="group mt-6 inline-flex items-center gap-3 text-[10px] uppercase tracking-[0.18em] text-espresso hover:text-copper"
          >
            <span className="link-underline">View all specials</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </Reveal>

        <div className="grid gap-px bg-line md:col-span-8 sm:grid-cols-2">
          {offers.map((offer, index) => (
            <Reveal key={offer.title} delay={index * 0.05} className="bg-porcelain p-5 md:p-6">
              <span className="text-[10px] tracking-[0.18em] text-copper">
                {String(index + 1).padStart(2, "0")}
              </span>
              <p className="mt-3 font-display text-xl leading-tight text-ink md:text-2xl">
                {offer.title}
              </p>
              <p className="mt-2 text-xs leading-5 text-muted">{offer.detail}</p>
            </Reveal>
          ))}
        </div>
      </div>
      <div className="container-luxe mt-6">
        <p className="text-[10px] leading-5 text-muted">
          Offers are reproduced from Phoenix Medspa&apos;s published December
          specials. Eligibility, availability and current terms are confirmed at
          booking. Offers are not a guarantee of treatment suitability.
        </p>
      </div>
    </section>
  );
}
