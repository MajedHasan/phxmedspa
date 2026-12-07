import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight, CalendarDays, MapPin, Phone } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { BookingCta } from "@/components/booking-cta";
import { ButtonLink } from "@/components/ui/button";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Miami Appointments with Dr. Paul Dillaway",
  description:
    "Dr. Paul Dillaway is based in Miami and travels to Phoenix monthly. Information for patients seeking aesthetic treatment in Miami or Phoenix with Dr. Dillaway.",
  alternates: { canonical: "/miami" },
};

export default function MiamiPage() {
  return (
    <>
      <section className="bg-porcelain pb-16 pt-8 md:pb-24 md:pt-10">
        <div className="container-luxe">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "About", href: "/about" },
              { label: "Miami" },
            ]}
          />
          <div className="mt-8 grid gap-12 md:grid-cols-12 md:items-center md:gap-10">
            <div className="md:col-span-7">
              <p className="eyebrow mb-5">Miami &amp; Phoenix</p>
              <h1 className="display-xl text-ink">
                One physician.{" "}
                <em className="font-light italic text-copper">Two coasts.</em>
              </h1>
              <p className="body-lg mt-7 max-w-xl text-muted">
                Dr. Paul Dillaway lives in Miami and travels to Phoenix monthly to
                treat patients. If you are looking for him in Miami, contact the
                clinic directly so the team can confirm his current schedule.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <ButtonLink href="/book-now">
                  Request an appointment
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </ButtonLink>
                <a
                  href={site.phoneHref}
                  className="inline-flex min-h-13 items-center gap-3 border border-espresso/25 px-6 text-[10px] uppercase tracking-[0.18em] text-espresso transition-colors hover:border-espresso"
                >
                  <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                  Call or text
                </a>
              </div>
              <p className="mt-5 max-w-lg text-[10px] leading-5 text-muted">
                Miami availability is arranged directly with the clinic. There is
                no separate Miami booking page or published Miami address on this
                concept; do not travel to a listed address without confirmation.
              </p>
            </div>

            <div className="md:col-span-5">
              <figure>
                <div className="relative aspect-[4/5] overflow-hidden bg-sand">
                  <Image
                    src="/images/treatment-dr-paul.jpg"
                    alt="Dr. Paul Dillaway, DO, treating a patient at Phoenix Medspa"
                    fill
                    priority
                    sizes="(max-width: 768px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="mt-3 text-[9px] uppercase tracking-[0.14em] text-muted">
                  Dr. Paul Dillaway, DO · Phoenix Medspa
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-ivory py-16 md:py-24">
        <div className="container-luxe grid gap-12 md:grid-cols-12 md:gap-16">
          <div className="md:col-span-5">
            <p className="eyebrow mb-5">Phoenix dates</p>
            <h2 className="display-lg text-ink">
              When Dr. Dillaway is{" "}
              <em className="font-light italic text-copper">in Arizona</em>.
            </h2>
            <p className="mt-6 max-w-md text-sm leading-7 text-muted">
              The clinic publishes Dr. Dillaway&apos;s Phoenix visit windows. Dates
              are set by the clinic and can change; always confirm your appointment
              through the booking system before making plans.
            </p>
          </div>

          <div className="md:col-span-6 md:col-start-7">
            <div className="border border-line bg-porcelain">
              <div className="flex items-center gap-3 border-b border-line px-6 py-4">
                <CalendarDays className="h-4 w-4 text-copper" aria-hidden="true" />
                <p className="text-[10px] uppercase tracking-[0.18em] text-copper">
                  Published visit windows
                </p>
              </div>
              <ul className="divide-y divide-line">
                {[
                  ["December", "9–12"],
                  ["January", "13–16"],
                  ["February", "17–20"],
                ].map(([month, dates]) => (
                  <li key={month} className="flex items-baseline justify-between gap-4 px-6 py-5">
                    <span className="font-display text-2xl text-ink">{month}</span>
                    <span className="text-sm tabular-nums text-copper">{dates}</span>
                  </li>
                ))}
              </ul>
              <div className="border-t border-line px-6 py-4">
                <p className="text-[10px] leading-5 text-muted">
                  Reproduced from Phoenix Medspa&apos;s published schedule. These
                  dates are a snapshot and may already have changed. Confirm with
                  the clinic before booking travel or time off.
                </p>
              </div>
            </div>

            <div className="mt-5 flex items-start gap-3 border-l-2 border-copper bg-porcelain p-4">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-copper" aria-hidden="true" />
              <p className="text-xs leading-6 text-muted">
                Phoenix patients are seen at 3115 E Indian School Rd, Suite 51,
                Phoenix, AZ 85016. For Mesa appointments with Kelsey Jueth, RN, use
                the same booking system and select Mesa.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-porcelain py-16 md:py-24">
        <div className="container-luxe grid gap-12 md:grid-cols-12 md:gap-16">
          <div className="md:col-span-5">
            <p className="eyebrow mb-5">Miami enquiries</p>
            <h2 className="display-md text-ink">How to ask about Miami.</h2>
            <p className="mt-5 text-sm leading-7 text-muted">
              Because Miami appointments are not published as a standalone
              schedule, the honest answer is: ask first. Contact the clinic with
              your name, the treatment you are considering and your preferred
              window. The team will tell you whether an appointment is possible.
            </p>
          </div>
          <div className="md:col-span-6 md:col-start-7">
            <ol className="divide-y divide-line border-y border-line">
              {[
                ["Contact the clinic", "Call, text or email with your request. Include the treatment and your preferred dates."],
                ["Wait for confirmation", "Do not assume an appointment exists until the clinic confirms the time, place and practitioner."],
                ["Book through the clinic", "If a Miami appointment is agreed, the team will explain how to secure it and what it costs."],
              ].map(([title, copy], index) => (
                <li key={title} className="grid grid-cols-[2rem_1fr] gap-4 py-5">
                  <span className="text-[10px] tracking-[0.18em] text-copper">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <p className="font-display text-xl text-ink">{title}</p>
                    <p className="mt-1 text-sm leading-6 text-muted">{copy}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={site.phoneHref}
                className="inline-flex min-h-11 items-center gap-2 bg-espresso px-5 text-[10px] uppercase tracking-[0.18em] text-ivory transition-colors hover:bg-copper"
              >
                <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                {site.phoneDisplay}
              </a>
              <a
                href={site.emailHref}
                className="inline-flex min-h-11 items-center border border-espresso/25 px-5 text-[10px] uppercase tracking-[0.18em] text-espresso transition-colors hover:border-espresso"
              >
                {site.email}
              </a>
            </div>
          </div>
        </div>
      </section>

      <BookingCta
        eyebrow="Phoenix or Miami"
        title="Ask before you travel."
        copy="Dr. Dillaway's schedule spans two states. Confirm the location, date and practitioner with the clinic before you book flights or take time off."
      />
    </>
  );
}
