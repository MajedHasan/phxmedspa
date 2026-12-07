import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, Star } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { BookingCta } from "@/components/booking-cta";
import { ButtonLink } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { site } from "@/lib/site";
import { reviews } from "@/lib/reviews";

export const metadata: Metadata = {
  title: "Our Story & Approach",
  description:
    "How Phoenix Medspa plans aesthetic care: conservative treatment, physician oversight, transparent pricing and follow-up. Serving Phoenix and Mesa, Arizona.",
  alternates: { canonical: "/about" },
};

const principles = [
  {
    number: "01",
    title: "Assess before you prescribe",
    body: "Facial proportions, movement, skin quality and health history come before product selection. A treatment that is popular online may not be right for your anatomy.",
  },
  {
    number: "02",
    title: "Plan conservatively",
    body: "We prefer to build in stages and review the result. Over-treatment is difficult to reverse; subtlety can always be added to.",
  },
  {
    number: "03",
    title: "Price it before you treat",
    body: "Published pricing, a written plan and a total cost before anything begins. Unit prices are not a quote for a complete result, and we will say so.",
  },
  {
    number: "04",
    title: "Follow up",
    body: "Healing takes time. We review outcomes, manage questions and plan next steps — including when the answer is no further treatment.",
  },
];

export default function AboutPage() {
  const featured = reviews[2];

  return (
    <>
      <section className="bg-porcelain pb-16 pt-8 md:pb-24 md:pt-10">
        <div className="container-luxe">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "About" }]} />
          <div className="mt-8 grid gap-12 md:grid-cols-12 md:items-end md:gap-10">
            <div className="md:col-span-7">
              <p className="eyebrow mb-5">Our story</p>
              <h1 className="display-xl text-ink">
                Aesthetic care, with a{" "}
                <em className="font-light italic text-copper">physician&apos;s discipline</em>.
              </h1>
              <p className="body-lg mt-8 max-w-xl text-muted">
                Phoenix Medspa is a boutique practice led by Dr. Paul Dillaway,
                DO, with registered nurse injectors in Phoenix and Mesa. The
                approach is simple: understand the face, explain the options,
                treat conservatively and be honest about the limits.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <ButtonLink href="/book-now">
                  Book a consultation
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </ButtonLink>
                <ButtonLink href="/team" variant="outline">
                  Meet the team
                </ButtonLink>
              </div>
            </div>
            <div className="md:col-span-5">
              <figure>
                <div className="relative aspect-[4/5] overflow-hidden bg-sand">
                  <Image
                    src="/images/treatment-dr-paul.jpg"
                    alt="Dr. Paul Dillaway, DO, performing an injectable treatment at Phoenix Medspa"
                    fill
                    priority
                    sizes="(max-width: 768px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="mt-3 text-[9px] uppercase tracking-[0.14em] text-muted">
                  Dr. Paul Dillaway, DO · Aesthetic injections
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-ivory py-20 md:py-28">
        <div className="container-luxe grid gap-14 md:grid-cols-12 md:gap-16">
          <Reveal className="md:col-span-5">
            <p className="eyebrow mb-5">What we believe</p>
            <h2 className="display-lg text-ink">
              The best work is{" "}
              <em className="font-light italic text-copper">barely visible</em>.
            </h2>
            <div className="prose-luxe mt-8 max-w-md">
              <p>
                Most people do not want to look treated. They want to look rested,
                balanced or more like themselves on a good day. That is a different
                goal from chasing a trend, and it requires restraint.
              </p>
              <p>
                Restraint is not the same as doing less for its own sake. It means
                choosing the right treatment, the right amount and the right
                interval — and declining to treat when the risk outweighs the
                benefit.
              </p>
            </div>
          </Reveal>

          <div className="md:col-span-6 md:col-start-7">
            <div className="divide-y divide-line border-y border-line">
              {principles.map((principle, index) => (
                <Reveal key={principle.number} delay={index * 0.05}>
                  <div className="grid grid-cols-[2.5rem_1fr] gap-4 py-6 sm:grid-cols-[3.5rem_1fr] sm:gap-6">
                    <span className="pt-1 text-[10px] tracking-[0.18em] text-copper">
                      {principle.number}
                    </span>
                    <div>
                      <h3 className="font-display text-2xl text-ink">
                        {principle.title}
                      </h3>
                      <p className="mt-2 text-sm leading-7 text-muted">
                        {principle.body}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-porcelain py-20 md:py-28">
        <div className="container-luxe grid gap-12 md:grid-cols-12 md:gap-16">
          <Reveal className="md:col-span-5">
            <p className="eyebrow mb-5">The practice</p>
            <h2 className="display-lg text-ink">
              Small by design.{" "}
              <em className="font-light italic text-copper">Personal by default.</em>
            </h2>
            <p className="mt-7 text-sm leading-7 text-muted">
              Both locations sit inside Salon Boutique — a quieter setting than a
              traditional clinic floor. You are seen by appointment, by the
              injector you booked with, with time to ask questions.
            </p>
            <ul className="mt-8 space-y-3">
              {[
                "Physician oversight and registered nurse injectors",
                "Two Valley locations: Phoenix and Mesa",
                "Dr. Dillaway also treats patients in Miami",
                "Transparent per-unit and per-area pricing",
              ].map((item) => (
                <li key={item} className="flex gap-3 text-sm leading-6 text-espresso">
                  <Check className="mt-1 h-3.5 w-3.5 shrink-0 text-copper" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
            <Link
              href="/locations"
              className="group mt-8 inline-flex items-center gap-3 text-[10px] uppercase tracking-[0.18em] text-espresso hover:text-copper"
            >
              <span className="link-underline">Locations &amp; directions</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>

          <Reveal delay={0.08} className="md:col-span-6 md:col-start-7">
            <figure className="border border-line bg-ivory p-7 md:p-9">
              <div className="flex items-center gap-1" aria-hidden="true">
                {[0, 1, 2, 3, 4].map((i) => (
                  <Star key={i} className="h-4 w-4 fill-copper text-copper" />
                ))}
              </div>
              <blockquote className="mt-6 font-display text-2xl leading-[1.45] text-ink md:text-3xl">
                &ldquo;{featured.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3 text-[10px] uppercase tracking-[0.16em] text-muted">
                <span className="h-px w-8 bg-copper" aria-hidden="true" />
                {featured.name} · {featured.source}
              </figcaption>
              <p className="mt-8 border-t border-line pt-5 text-[10px] uppercase tracking-[0.14em] text-muted">
                {site.rating.value} / 5 · {site.rating.count} Google reviews · as of{" "}
                {site.rating.asOf}
              </p>
              <p className="mt-2 text-[10px] leading-5 text-muted">
                Verbatim review, attributed. Ratings change over time.
              </p>
            </figure>
          </Reveal>
        </div>
      </section>

      <section className="border-y border-line bg-sand/60 py-20 md:py-24">
        <div className="container-luxe">
          <SectionHeading
            eyebrow="Credentials"
            title={
              <>
                Who is treating you, and{" "}
                <em className="font-light italic text-copper">what they are qualified to do</em>.
              </>
            }
            intro="Training and licensure are not marketing details. They are the basis on which an injector should be trusted with your face."
            link={{ label: "Full team profiles", href: "/team" }}
            align="center"
          />
          <div className="mt-12 grid gap-px bg-line md:grid-cols-3">
            {[
              ["Dr. Paul Dillaway", "DO · Family Medicine", "Certified in cosmetic injectables since 2014; treats in Phoenix and Miami."],
              ["Refel Seleem", "RN · Phoenix", "Registered nurse since 2019; certified at the Institute of Aesthetics, Scottsdale."],
              ["Kelsey Jueth", "RN · Mesa", "Registered nurse with hospital experience; certified at the Institute of Aesthetics, Scottsdale."],
            ].map(([name, role, copy]) => (
              <div key={name} className="bg-ivory p-7 md:p-8">
                <p className="font-display text-2xl text-ink">{name}</p>
                <p className="mt-1 text-[10px] uppercase tracking-[0.16em] text-copper">{role}</p>
                <p className="mt-4 text-xs leading-6 text-muted">{copy}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 text-[10px] leading-5 text-muted">
            Credentials are reproduced from the clinic&apos;s published biographies.
            Current licensure and scope of practice should be confirmed directly
            with the clinic.
          </p>
        </div>
      </section>

      <BookingCta
        eyebrow="Start here"
        title="A consultation is a conversation, not a commitment."
        copy="Tell us what you notice and what you would like to understand. We will assess suitability, explain the options and give you a clear price."
      />
    </>
  );
}
