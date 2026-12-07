import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { treatments, type Treatment } from "@/lib/treatments";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { ButtonLink } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { BookingCta } from "@/components/booking-cta";

export const metadata: Metadata = {
  title: "Treatments | Botox, Fillers, PRP & Skin in Phoenix",
  description:
    "Explore physician-led aesthetic treatments at Phoenix Medspa: Botox and Dysport, dermal fillers, PRP/PRF microneedling, hair restoration, peels and threads.",
  alternates: { canonical: "/treatments" },
};

const groups: { title: string; copy: string; category: Treatment["category"] }[] = [
  {
    title: "Expression & volume",
    copy: "Softening lines and restoring support without changing the character of your face.",
    category: "Injectables",
  },
  {
    title: "Skin quality & regeneration",
    copy: "Treatments that support the skin's own repair processes — texture, tone and under-eye quality.",
    category: "Regenerative",
  },
  {
    title: "Peels & resurfacing",
    copy: "Medical-grade exfoliation for pigmentation, blemishes and dullness.",
    category: "Skin",
  },
  {
    title: "Lift & contour",
    copy: "Non-surgical options for selected laxity and stubborn fullness, with honest limits.",
    category: "Contour",
  },
];

function TreatmentCard({ treatment, index }: { treatment: Treatment; index: number }) {
  return (
    <Reveal delay={index * 0.05}>
      <Link
        href={treatment.href}
        className="group flex h-full flex-col border border-line bg-porcelain transition-colors hover:border-clay"
      >
        <div className="relative aspect-[16/10] overflow-hidden bg-sand">
          {treatment.image ? (
            <Image
              src={treatment.image.src}
              alt={treatment.image.alt}
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              className="object-cover transition-transform duration-[900ms] group-hover:scale-[1.04]"
            />
          ) : (
            <div className="flex h-full flex-col justify-between bg-plum p-5 text-ivory">
              <p className="text-[9px] uppercase tracking-[0.18em] text-gold">
                {treatment.category}
              </p>
              <p className="font-display text-3xl leading-none text-ivory/80">
                {treatment.eyebrow}
              </p>
            </div>
          )}
          <span className="absolute left-4 top-4 bg-porcelain/90 px-2.5 py-1 text-[9px] uppercase tracking-[0.14em] text-espresso">
            {treatment.category}
          </span>
        </div>
        <div className="flex flex-1 flex-col justify-between p-5">
          <div>
            <h3 className="font-display text-2xl leading-tight text-ink group-hover:text-copper">
              {treatment.navName}
            </h3>
            <p className="mt-2 line-clamp-3 text-xs leading-5 text-muted">
              {treatment.standfirst}
            </p>
          </div>
          <div className="mt-5 flex items-center justify-between border-t border-line pt-4">
            <span className="text-[10px] uppercase tracking-[0.14em] text-muted">
              From {treatment.pricing[0].price}
            </span>
            <ArrowUpRight
              className="h-4 w-4 text-copper transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </div>
        </div>
      </Link>
    </Reveal>
  );
}

export default function TreatmentsPage() {
  return (
    <>
      <section className="bg-porcelain pb-16 pt-8 md:pb-20 md:pt-10">
        <div className="container-luxe">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Treatments" }]} />
          <div className="mt-8 grid gap-10 md:grid-cols-12">
            <div className="md:col-span-7">
              <p className="eyebrow mb-5">The treatment menu</p>
              <h1 className="display-xl text-ink">
                A considered menu,{" "}
                <em className="font-light italic text-copper">not a catalogue</em>.
              </h1>
            </div>
            <div className="md:col-span-5 md:pt-12">
              <p className="body-lg text-muted">
                Every treatment here is chosen for a reason, planned after an
                assessment, and priced before you commit. If a treatment is not
                right for you, we will say so.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <ButtonLink href="/book-now">
                  Book a consultation
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </ButtonLink>
                <ButtonLink href="/results" variant="outline">
                  See results
                </ButtonLink>
              </div>
            </div>
          </div>

          <nav aria-label="Treatment categories" className="mt-12 border-y border-line">
            <ul className="flex flex-wrap gap-x-8 gap-y-2 py-4">
              {groups.map((group) => (
                <li key={group.category}>
                  <a
                    href={`#${group.category.toLowerCase()}`}
                    className="text-[10px] uppercase tracking-[0.18em] text-muted transition-colors hover:text-copper"
                  >
                    {group.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </section>

      <div className="bg-porcelain pb-20 md:pb-28">
        <div className="container-luxe space-y-20 md:space-y-28">
          {groups.map((group) => {
            const items = treatments.filter((treatment) => treatment.category === group.category);
            if (items.length === 0) return null;
            return (
              <section
                key={group.category}
                id={group.category.toLowerCase()}
                className="scroll-mt-28"
              >
                <div className="mb-8 flex flex-col justify-between gap-4 border-b border-line pb-5 md:flex-row md:items-end">
                  <div>
                    <p className="eyebrow mb-3">{group.category}</p>
                    <h2 className="display-md text-ink">{group.title}</h2>
                  </div>
                  <p className="max-w-sm text-sm leading-6 text-muted">{group.copy}</p>
                </div>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {items.map((treatment, index) => (
                    <TreatmentCard key={treatment.slug} treatment={treatment} index={index} />
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      </div>

      <section className="border-y border-line bg-ivory py-20 md:py-24">
        <div className="container-luxe grid gap-12 md:grid-cols-12">
          <Reveal className="md:col-span-4">
            <p className="eyebrow mb-5">Not sure where to start?</p>
            <h2 className="display-md text-ink">Tell us the concern, not the product.</h2>
          </Reveal>
          <Reveal delay={0.08} className="md:col-span-7 md:col-start-6">
            <div className="divide-y divide-line border-y border-line">
              {[
                ["Lines and movement", "Botox, Dysport or Daxxify may be appropriate. We assess movement first."],
                ["Volume loss or shape", "Filler or a biostimulator may help. The area and your anatomy determine the choice."],
                ["Texture, tone or scars", "Microneedling with PRP/PRF or a medical peel may be considered."],
                ["Thinning hair", "PRP may be supportive for selected cases, but the cause needs assessment first."],
                ["Laxity or fullness", "Threads or Kybella may be options for selected patients — not every concern is injectable."],
              ].map(([title, copy], index) => (
                <div key={title} className="grid grid-cols-[2rem_1fr] gap-4 py-5">
                  <span className="text-[10px] tracking-[0.18em] text-copper">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <p className="font-display text-xl text-ink">{title}</p>
                    <p className="mt-1 text-sm leading-6 text-muted">{copy}</p>
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-5 text-[11px] leading-5 text-muted">
              This is general guidance, not a diagnosis. A consultation is required
              to determine whether a treatment is appropriate for you.
            </p>
          </Reveal>
        </div>
      </section>

      <BookingCta
        title="Book an assessment, not a sales pitch."
        copy="Choose a treatment or a general consultation. We will review your history, explain the options and give you a clear price."
      />
    </>
  );
}
