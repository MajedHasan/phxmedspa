import type { Metadata } from "next";
import { ArrowRight, BadgePercent, GraduationCap, Sparkles } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { BookingCta } from "@/components/booking-cta";
import { ButtonLink } from "@/components/ui/button";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Specials & Offers",
  description:
    "Current published offers at Phoenix Medspa, including tox units with filler, PRP under-eye and PRF EZ Gel pricing. Eligibility and availability confirmed at booking.",
  alternates: { canonical: "/specials" },
};

const offers = [
  {
    icon: Sparkles,
    title: "20 free units of tox",
    price: "With 1 syringe of filler",
    body: "A combined treatment offer. The filler and tox are assessed together; the free units apply to the neuromodulator portion of the same plan.",
    note: "Filler purchase required. Not a standalone free treatment.",
  },
  {
    icon: Sparkles,
    title: "50 free units of tox",
    price: "With 2 syringes of filler",
    body: "For patients planning two syringes of filler in the same treatment plan. Suitability and the exact product are confirmed at consultation.",
    note: "Filler purchase required. Not a standalone free treatment.",
  },
  {
    icon: BadgePercent,
    title: "PRP microneedling — under-eye",
    price: "$250",
    body: "A published December offer on PRP/PRF microneedling for the under-eye area. A series may still be recommended for best results.",
    note: "Confirm current price and availability when booking.",
  },
  {
    icon: BadgePercent,
    title: "PRF EZ Gel",
    price: "$350",
    body: "A published December offer on PRF EZ Gel, subject to assessment of the under-eye area and your suitability.",
    note: "Confirm current price and availability when booking.",
  },
  {
    icon: GraduationCap,
    title: "Teachers' tox pricing",
    price: "$9 / unit",
    body: "Teachers receive $9 per unit on neuromodulator treatment with a valid school ID. The treating clinician will assess the appropriate dose.",
    note: "Valid school ID required. Dose determined at assessment.",
  },
  {
    icon: BadgePercent,
    title: "New-client tox pricing",
    price: "$9 / unit",
    body: "New patients receive $9 per unit on neuromodulator treatment. This is a starting price per unit, not a quote for a full treatment.",
    note: "New clients only. Confirm eligibility at booking.",
  },
];

export default function SpecialsPage() {
  return (
    <>
      <section className="bg-porcelain pb-14 pt-8 md:pb-20 md:pt-10">
        <div className="container-luxe">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Specials" }]} />
          <div className="mt-8 grid gap-10 md:grid-cols-12 md:items-end">
            <div className="md:col-span-7">
              <p className="eyebrow mb-5">Current offers</p>
              <h1 className="display-xl text-ink">
                Published offers,{" "}
                <em className="font-light italic text-copper">without the fine-print games</em>.
              </h1>
              <p className="body-lg mt-7 max-w-xl text-muted">
                These are the offers Phoenix Medspa has published for December.
                Eligibility, availability and the current price are confirmed when
                you book. An offer does not make a treatment appropriate for you.
              </p>
            </div>
            <div className="md:col-span-4 md:col-start-9">
              <ButtonLink href="/book-now" className="w-full">
                Book and confirm an offer
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
              <p className="mt-3 text-[10px] leading-5 text-muted">
                Mention the offer when booking. Offers cannot be combined unless
                the clinic confirms otherwise.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-porcelain pb-20 md:pb-28">
        <div className="container-luxe">
          <div className="grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-3">
            {offers.map((offer) => {
              const Icon = offer.icon;
              return (
                <article key={offer.title} className="flex flex-col bg-ivory p-7 md:p-8">
                  <Icon className="h-5 w-5 text-copper" aria-hidden="true" />
                  <p className="mt-6 text-[10px] uppercase tracking-[0.18em] text-copper">
                    {offer.price}
                  </p>
                  <h2 className="mt-2 font-display text-3xl leading-tight text-ink">
                    {offer.title}
                  </h2>
                  <p className="mt-4 flex-1 text-sm leading-6 text-muted">{offer.body}</p>
                  <p className="mt-6 border-t border-line pt-4 text-[10px] leading-5 text-muted">
                    {offer.note}
                  </p>
                </article>
              );
            })}
          </div>

          <div className="mt-10 grid gap-8 border-t border-line pt-8 md:grid-cols-12">
            <div className="md:col-span-5">
              <p className="eyebrow mb-4">The honest caveats</p>
              <h2 className="font-display text-3xl text-ink">What an offer is not.</h2>
            </div>
            <div className="md:col-span-6 md:col-start-7">
              <ul className="space-y-4">
                {[
                  "An offer is not a medical recommendation. Suitability is assessed individually, and we may decline to treat.",
                  "Free tox units with filler are conditional on the filler purchase and on the clinician's plan. They are not a discount you can apply to any treatment.",
                  "Prices and offers change. This page reproduces what the clinic published for December 2026 and may lag behind the live booking system.",
                  "Offers cannot be combined unless the clinic confirms it in writing. Ask before you book.",
                  "Discounted treatment does not reduce the need for consent, aftercare or follow-up.",
                ].map((item) => (
                  <li key={item} className="border-b border-line/70 pb-4 text-sm leading-6 text-muted last:border-b-0">
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-[10px] leading-5 text-muted">
                Confirm current terms with Phoenix Medspa:{" "}
                <a href={site.phoneHref} className="text-espresso underline decoration-line underline-offset-4 hover:text-copper">
                  {site.phoneDisplay}
                </a>
                .
              </p>
            </div>
          </div>
        </div>
      </section>

      <BookingCta
        eyebrow="Claiming an offer"
        title="Mention it when you book."
        copy="Tell us which published offer you are asking about. We will confirm eligibility, explain any conditions and include it in your written plan."
      />
    </>
  );
}
