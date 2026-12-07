import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { ResultsFilter } from "@/components/results/results-filter";
import { BookingCta } from "@/components/booking-cta";
import { ButtonLink } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Before & After Results",
  description:
    "Browse before and after results published by Phoenix Medspa for lip filler, facial fillers, neuromodulators and PRF treatments. Individual results vary.",
  alternates: { canonical: "/results" },
};

export default function ResultsPage() {
  return (
    <>
      <section className="bg-porcelain pb-12 pt-8 md:pb-16 md:pt-10">
        <div className="container-luxe">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Results" }]} />
          <div className="mt-8 grid gap-10 md:grid-cols-12 md:items-end">
            <div className="md:col-span-7">
              <p className="eyebrow mb-5">Before &amp; after</p>
              <h1 className="display-xl text-ink">
                Results, shown{" "}
                <em className="font-light italic text-copper">honestly</em>.
              </h1>
              <p className="body-lg mt-7 max-w-xl text-muted">
                These are images published by Phoenix Medspa — not stock
                photography, not retouched composites made for this concept. We
                have kept them in their original form and have not relabelled
                which panel is before or after.
              </p>
            </div>
            <div className="md:col-span-4 md:col-start-9">
              <div className="border border-line bg-ivory p-6">
                <p className="text-[10px] uppercase tracking-[0.18em] text-copper">
                  A note on results
                </p>
                <p className="mt-3 text-xs leading-6 text-muted">
                  Aesthetic outcomes depend on anatomy, product, dose, technique
                  and healing. Images cannot predict your result. Consent for
                  publication is held by the clinic, not by this concept.
                </p>
                <ButtonLink href="/book-now" className="mt-5 w-full" size="md">
                  Book a consultation
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </ButtonLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-porcelain pb-20 md:pb-28">
        <div className="container-luxe">
          <ResultsFilter />
        </div>
      </section>

      <BookingCta
        eyebrow="Your result starts with a plan"
        title="See something you would like to discuss?"
        copy="Bring a photo or a concern to your consultation. We will explain what is realistic for your anatomy, what it costs and what recovery looks like."
      />
    </>
  );
}
