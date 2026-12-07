import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, MapPin, Phone, ShieldCheck } from "lucide-react";
import type { Metadata } from "next";
import { site } from "@/lib/site";
import { getTreatment, type Treatment } from "@/lib/treatments";
import type { ResultImage } from "@/lib/results";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { ButtonLink } from "@/components/ui/button";
import { FaqAccordion } from "@/components/ui/faq-accordion";
import { Reveal } from "@/components/ui/reveal";
import { ResultGallery } from "@/components/ui/result-gallery";
import { BookingCta } from "@/components/booking-cta";

export function buildTreatmentMetadata(treatment: Treatment): Metadata {
  return {
    title: treatment.seoTitle,
    description: treatment.seoDescription,
    alternates: { canonical: treatment.href },
    openGraph: {
      title: `${treatment.seoTitle} | Phoenix Medspa`,
      description: treatment.seoDescription,
      url: treatment.href,
      images: treatment.image
        ? [{ url: treatment.image.src, alt: treatment.image.alt }]
        : undefined,
    },
  };
}

export function TreatmentPage({
  treatment,
  gallery,
}: {
  treatment: Treatment;
  gallery?: ResultImage[];
}) {
  const related = treatment.related
    .map((slug) => getTreatment(slug))
    .filter((item): item is Treatment => Boolean(item));

  const schema = {
    "@context": "https://schema.org",
    "@type": "MedicalProcedure",
    name: treatment.name,
    description: treatment.seoDescription,
    procedureType: treatment.category,
    provider: { "@id": `${site.url}/#clinic` },
    url: `${site.url}${treatment.href}`,
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: site.url },
      {
        "@type": "ListItem",
        position: 2,
        name: "Treatments",
        item: `${site.url}/treatments`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: treatment.name,
        item: `${site.url}${treatment.href}`,
      },
    ],
  };

  return (
    <>
      <section className="bg-porcelain pb-14 pt-8 md:pb-20 md:pt-10">
        <div className="container-luxe">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Treatments", href: "/treatments" },
              { label: treatment.navName },
            ]}
          />

          <div className="mt-8 grid gap-12 md:grid-cols-12 md:gap-10 md:pt-4">
            <div className="md:col-span-7">
              <p className="eyebrow mb-5">{treatment.eyebrow}</p>
              <h1 className="display-xl max-w-[13ch] text-ink">{treatment.h1}</h1>
              <p className="body-lg mt-7 max-w-xl text-muted">{treatment.standfirst}</p>

              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <ButtonLink href="/book-now" size="lg">
                  Book this treatment
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </ButtonLink>
                <ButtonLink href="#pricing" variant="outline" size="lg">
                  View pricing
                </ButtonLink>
              </div>

              <p className="mt-6 max-w-lg text-[11px] leading-5 text-muted">
                A consultation is required to confirm suitability. Pricing shown
                is published by Phoenix Medspa and confirmed before treatment.
              </p>
            </div>

            <div className="md:col-span-5">
              {treatment.image ? (
                <figure>
                  <div className="relative aspect-[4/5] overflow-hidden bg-sand">
                    <Image
                      src={treatment.image.src}
                      alt={treatment.image.alt}
                      fill
                      priority
                      sizes="(max-width: 768px) 100vw, 40vw"
                      className="object-cover"
                    />
                  </div>
                  {treatment.imageCaption && (
                    <figcaption className="mt-3 flex items-center justify-between gap-3 text-[9px] uppercase tracking-[0.14em] text-muted">
                      <span>{treatment.imageCaption}</span>
                      <span>Phoenix Medspa</span>
                    </figcaption>
                  )}
                </figure>
              ) : (
                <div className="flex aspect-[4/5] flex-col justify-between bg-plum p-8 text-ivory">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.2em] text-gold">
                      {treatment.category} · Phoenix Medspa
                    </p>
                    <p className="mt-6 font-display text-[4.5rem] leading-[0.85] text-ivory/15">
                      {treatment.eyebrow.split(" ")[0]}
                    </p>
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.18em] text-ivory/50">
                      From
                    </p>
                    <p className="mt-1 font-display text-4xl text-ivory">
                      {treatment.pricing[0].price}
                    </p>
                    <p className="mt-4 max-w-[26ch] text-xs leading-5 text-ivory/55">
                      {treatment.eyebrow}. Planned after an in-person assessment.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="mt-12 grid grid-cols-2 gap-px border-y border-line bg-line md:grid-cols-4">
            {[
              ["Category", treatment.category],
              ["From", treatment.pricing[0].price],
              ["Locations", "Phoenix & Mesa"],
              ["Planning", "Consultation first"],
            ].map(([label, value]) => (
              <div key={label} className="bg-porcelain px-4 py-4">
                <p className="text-[9px] uppercase tracking-[0.16em] text-muted">{label}</p>
                <p className="mt-1 font-display text-lg text-ink">{value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-porcelain pb-20 md:pb-28">
        <div className="container-luxe grid gap-12 md:grid-cols-12 md:gap-16">
          <Reveal className="md:col-span-4">
            <div className="sticky top-32 border border-line bg-ivory p-6">
              <p className="eyebrow mb-4">Often considered for</p>
              <ul className="space-y-2.5">
                {treatment.concerns.map((concern) => (
                  <li key={concern} className="flex gap-3 text-sm leading-6 text-espresso">
                    <Check className="mt-1 h-3.5 w-3.5 shrink-0 text-copper" aria-hidden="true" />
                    {concern}
                  </li>
                ))}
              </ul>
              <div className="mt-6 border-t border-line pt-5">
                <p className="text-[10px] uppercase tracking-[0.16em] text-muted">Treatment planning</p>
                <p className="mt-2 text-xs leading-5 text-muted">
                  Suitability depends on your anatomy, health history and goals.
                  This list is not a diagnosis or a promise of results.
                </p>
              </div>
            </div>
          </Reveal>

          <div className="md:col-span-7 md:col-start-6">
            <Reveal>
              <p className="eyebrow mb-5">The treatment</p>
              <div className="prose-luxe">
                {treatment.intro.map((paragraph) => (
                  <p key={paragraph.slice(0, 40)}>{paragraph}</p>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.08} className="mt-12 border-t border-line pt-8">
              <h2 className="display-md text-ink">How it works</h2>
              <div className="mt-7 space-y-7">
                {treatment.howItWorks.map((step, index) => (
                  <div key={step.title} className="grid grid-cols-[2rem_1fr] gap-4">
                    <span className="pt-0.5 text-[10px] tracking-[0.18em] text-copper">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="font-display text-2xl text-ink">{step.title}</h3>
                      <p className="mt-2 text-sm leading-7 text-muted">{step.body}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-ivory py-20 md:py-24">
        <div className="container-luxe grid gap-12 md:grid-cols-12 md:gap-16">
          <Reveal className="md:col-span-6">
            <p className="eyebrow mb-5">What to expect</p>
            <h2 className="display-md text-ink">At your appointment.</h2>
            <ul className="mt-7 space-y-4">
              {treatment.expect.map((item) => (
                <li key={item} className="flex gap-3 border-b border-line/70 pb-4 text-sm leading-6 text-muted last:border-b-0">
                  <Check className="mt-1 h-3.5 w-3.5 shrink-0 text-copper" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-8 border-l-2 border-copper bg-porcelain p-5">
              <p className="text-[10px] uppercase tracking-[0.18em] text-copper">Downtime</p>
              <p className="mt-2 text-sm leading-6 text-espresso">{treatment.downtime}</p>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="md:col-span-6">
            <div className="border border-line bg-porcelain p-6 md:p-8">
              <div className="flex items-center gap-3">
                <ShieldCheck className="h-5 w-5 text-copper" aria-hidden="true" />
                <p className="eyebrow">Safety &amp; considerations</p>
              </div>
              <ul className="mt-6 space-y-4">
                {treatment.safety.map((item) => (
                  <li key={item} className="flex gap-3 text-[13px] leading-6 text-muted">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-copper" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-6 border-t border-line pt-5">
                <p className="text-[11px] leading-5 text-muted">
                  If you have a question about your suitability, call us before
                  booking. For urgent symptoms after treatment, contact the clinic
                  or seek emergency care.
                </p>
                <a
                  href={site.phoneHref}
                  className="mt-3 inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.18em] text-espresso hover:text-copper"
                >
                  <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                  {site.phoneDisplay}
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {gallery && gallery.length > 0 && (
        <section className="bg-porcelain py-20 md:py-24">
          <div className="container-luxe">
            <div className="mb-10 flex flex-col justify-between gap-4 border-b border-line pb-6 md:flex-row md:items-end">
              <div>
                <p className="eyebrow mb-4">Results</p>
                <h2 className="display-md text-ink">
                  Published {treatment.navName.toLowerCase()} results.
                </h2>
              </div>
              <p className="max-w-sm text-[11px] leading-5 text-muted">
                Images supplied by Phoenix Medspa. Results vary by anatomy,
                product, dose and healing. Not a guarantee.
              </p>
            </div>
            <ResultGallery images={gallery} />
          </div>
        </section>
      )}

      <section id="pricing" className="scroll-mt-28 border-y border-line bg-sand/60 py-20 md:py-24">
        <div className="container-luxe grid gap-12 md:grid-cols-12 md:gap-16">
          <Reveal className="md:col-span-5">
            <p className="eyebrow mb-5">Pricing</p>
            <h2 className="display-md text-ink">What it costs.</h2>
            <p className="mt-5 max-w-md text-sm leading-7 text-muted">
              {treatment.pricingNote}
            </p>
            <div className="mt-8 flex items-center gap-3 border-t border-line pt-5 text-[11px] text-muted">
              <MapPin className="h-4 w-4 text-copper" aria-hidden="true" />
              Available in Phoenix and Mesa.
            </div>
          </Reveal>

          <Reveal delay={0.08} className="md:col-span-7">
            <div className="border-y border-espresso/15">
              {treatment.pricing.map((item) => (
                <div
                  key={item.label}
                  className="flex items-baseline justify-between gap-6 border-b border-espresso/10 py-4 last:border-b-0"
                >
                  <div>
                    <p className="font-display text-xl text-ink">{item.label}</p>
                    {item.note && (
                      <p className="mt-0.5 text-[10px] uppercase tracking-[0.12em] text-muted">
                        {item.note}
                      </p>
                    )}
                  </div>
                  <p className="shrink-0 text-sm tabular-nums text-copper">{item.price}</p>
                </div>
              ))}
            </div>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/book-now">
                Book a consultation
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
              <a
                href={site.phoneHref}
                className="inline-flex min-h-11 items-center justify-center gap-2 border border-espresso/25 px-5 text-[10px] uppercase tracking-[0.18em] text-espresso transition-colors hover:border-espresso"
              >
                <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                Ask a question
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-porcelain py-20 md:py-24">
        <div className="container-luxe grid gap-12 md:grid-cols-12 md:gap-16">
          <Reveal className="md:col-span-4">
            <p className="eyebrow mb-5">Questions</p>
            <h2 className="display-md text-ink">
              {treatment.navName} FAQs.
            </h2>
            <p className="mt-5 text-sm leading-7 text-muted">
              General information only. Your clinician will answer questions
              specific to your health and anatomy at consultation.
            </p>
          </Reveal>
          <Reveal delay={0.08} className="md:col-span-7 md:col-start-6">
            <FaqAccordion items={treatment.faqs} />
          </Reveal>
        </div>
      </section>

      <section className="bg-ivory py-16 md:py-20">
        <div className="container-luxe">
          <div className="flex flex-col justify-between gap-4 border-b border-line pb-6 md:flex-row md:items-end">
            <div>
              <p className="eyebrow mb-4">Continue exploring</p>
              <h2 className="display-md text-ink">Related treatments.</h2>
            </div>
            <Link
              href="/treatments"
              className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.18em] text-espresso hover:text-copper"
            >
              All treatments
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
          <div className="grid gap-px bg-line md:grid-cols-3">
            {related.map((item) => (
              <Link
                key={item.slug}
                href={item.href}
                className="group flex flex-col justify-between gap-8 bg-ivory p-6 transition-colors hover:bg-porcelain md:p-8"
              >
                <div>
                  <p className="text-[9px] uppercase tracking-[0.16em] text-copper">
                    {item.category}
                  </p>
                  <p className="mt-3 font-display text-2xl text-ink group-hover:text-copper">
                    {item.navName}
                  </p>
                </div>
                <span className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.16em] text-espresso">
                  Explore
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <BookingCta
        eyebrow="Book with confidence"
        title={`Ready to talk about ${treatment.navName.toLowerCase()}?`}
        copy="Choose a location and a time. We will confirm your history, assess suitability and explain the plan before anything begins."
        treatment={treatment.name}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify([schema, breadcrumbSchema]) }}
      />
    </>
  );
}
