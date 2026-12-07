import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowUpRight,
  CalendarDays,
  CheckCircle2,
  Clock,
  MapPin,
  Phone,
} from "lucide-react";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { Reveal } from "@/components/ui/reveal";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Book an Appointment",
  description:
    "Book Botox, dermal filler, PRP/PRF or skin treatments at Phoenix Medspa in Phoenix or Mesa, Arizona. Online booking opens the clinic's secure scheduling system.",
  alternates: { canonical: "/book-now" },
};

const steps = [
  {
    title: "Choose your location",
    body: "Phoenix or Mesa. The practitioner and available treatments differ by location, so pick the one that suits you first.",
  },
  {
    title: "Choose your treatment or consultation",
    body: "If you know what you want, select it. If you are deciding between options, choose a consultation or call us so we can guide you.",
  },
  {
    title: "Choose a time",
    body: "The booking calendar shows current availability. Times are real-time subject to the clinic's schedule; the confirmation is the source of truth.",
  },
  {
    title: "Complete the booking",
    body: "You will receive a confirmation from the clinic's booking system. Follow any preparation instructions it includes.",
  },
];

export default function BookNowPage() {
  return (
    <>
      <section className="bg-porcelain pb-14 pt-8 md:pb-20 md:pt-10">
        <div className="container-luxe">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Book" }]} />
          <div className="mt-8 grid gap-12 md:grid-cols-12 md:items-start md:gap-10">
            <div className="md:col-span-7">
              <p className="eyebrow mb-5">Appointments</p>
              <h1 className="display-xl text-ink">
                Book the appointment.{" "}
                <em className="font-light italic text-copper">Not a sales call.</em>
              </h1>
              <p className="body-lg mt-7 max-w-xl text-muted">
                Online booking is handled by Phoenix Medspa&apos;s scheduling
                system. You can choose a location, treatment and time, or book a
                consultation if you would rather talk first.
              </p>

              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <a
                  href={site.bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex min-h-14 items-center justify-between gap-8 bg-espresso px-7 text-[11px] font-medium uppercase tracking-[0.18em] text-ivory transition-colors hover:bg-copper"
                >
                  Open online booking
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </a>
                <a
                  href={site.phoneHref}
                  className="inline-flex min-h-14 items-center justify-center gap-3 border border-espresso/25 px-6 text-[11px] uppercase tracking-[0.18em] text-espresso transition-colors hover:border-espresso"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  Call or text
                </a>
              </div>

              <p className="mt-5 max-w-lg text-[10px] leading-5 text-muted">
                The booking button opens Phoenix Medspa&apos;s existing booking
                system at phxmedspa.com/book-now in a new tab. This redesign does
                not process bookings or payments itself.
              </p>

              <div className="mt-9 grid gap-4 sm:grid-cols-2">
                {site.locations.map((location) => (
                  <div key={location.id} className="border border-line bg-ivory p-5">
                    <div className="flex items-center gap-2">
                      <MapPin className="h-3.5 w-3.5 text-copper" aria-hidden="true" />
                      <p className="text-[10px] uppercase tracking-[0.16em] text-copper">
                        {location.name}
                      </p>
                    </div>
                    <p className="mt-2 text-sm leading-6 text-espresso">
                      {location.street}
                      <br />
                      {location.city}, {location.state} {location.zip}
                    </p>
                    <p className="mt-2 text-[10px] uppercase tracking-[0.12em] text-muted">
                      {location.practitioners}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <Reveal className="md:col-span-5">
              <div className="border border-line bg-ivory p-6 md:p-8">
                <div className="flex items-center gap-3">
                  <CalendarDays className="h-5 w-5 text-copper" aria-hidden="true" />
                  <p className="eyebrow">Before you start</p>
                </div>
                <ul className="mt-6 space-y-4">
                  {[
                    "Have a preferred location, treatment and time window in mind.",
                    "If you take blood thinners or have a bleeding disorder, mention it when booking.",
                    "Tell the clinic if you are pregnant, breastfeeding or trying to conceive.",
                    "For lip or under-eye treatment, allow two weeks before a major event.",
                    "If you are unsure which treatment to choose, book a consultation rather than guessing.",
                  ].map((item) => (
                    <li key={item} className="flex gap-3 text-[13px] leading-6 text-muted">
                      <CheckCircle2 className="mt-1 h-3.5 w-3.5 shrink-0 text-copper" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="mt-6 flex items-start gap-3 border-t border-line pt-5">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-copper" aria-hidden="true" />
                  <p className="text-[10px] leading-5 text-muted">
                    Opening hours are not published on this concept. The booking
                    calendar shows current appointment availability. If you need
                    to reach a person, call or text {site.phoneDisplay}.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-ivory py-16 md:py-24">
        <div className="container-luxe grid gap-12 md:grid-cols-12 md:gap-16">
          <div className="md:col-span-4">
            <p className="eyebrow mb-5">How it works</p>
            <h2 className="display-md text-ink">Four steps, no guesswork.</h2>
            <p className="mt-5 text-sm leading-7 text-muted">
              The booking flow belongs to Phoenix Medspa&apos;s existing system.
              This page explains what to expect so you are not surprised.
            </p>
          </div>
          <div className="md:col-span-7 md:col-start-6">
            <ol className="divide-y divide-line border-y border-line">
              {steps.map((step, index) => (
                <li key={step.title} className="grid grid-cols-[2.5rem_1fr] gap-4 py-6 sm:grid-cols-[3.5rem_1fr] sm:gap-6">
                  <span className="pt-1 text-[10px] tracking-[0.18em] text-copper">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="font-display text-2xl text-ink">{step.title}</h3>
                    <p className="mt-2 text-sm leading-7 text-muted">{step.body}</p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <a
                href={site.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-12 items-center justify-between gap-6 bg-espresso px-6 text-[10px] uppercase tracking-[0.18em] text-ivory transition-colors hover:bg-copper"
              >
                Continue to booking
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <Link
                href="/contact"
                className="text-[10px] uppercase tracking-[0.18em] text-muted underline decoration-line underline-offset-4 hover:text-espresso"
              >
                Ask a question first
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-porcelain py-16 md:py-20">
        <div className="container-luxe">
          <div className="grid gap-8 md:grid-cols-12 md:items-center">
            <div className="md:col-span-7">
              <p className="eyebrow mb-4">A note on this redesign</p>
              <h2 className="font-display text-3xl text-ink">
                The booking system is real. This page is a concept.
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-7 text-muted">
                Phoenix Medspa uses Booknetic on its live WordPress site. This
                redesign links to that existing booking page instead of building a
                replacement. If the link is temporarily unavailable, call or text{" "}
                <a
                  href={site.phoneHref}
                  className="text-espresso underline decoration-line underline-offset-4 hover:text-copper"
                >
                  {site.phoneDisplay}
                </a>
                .
              </p>
            </div>
            <div className="md:col-span-4 md:col-start-9">
              <div className="border border-line bg-ivory p-5">
                <p className="text-[10px] uppercase tracking-[0.16em] text-copper">
                  What this page does not do
                </p>
                <ul className="mt-3 space-y-2 text-xs leading-5 text-muted">
                  <li>It does not take payment or deposits.</li>
                  <li>It does not confirm a medical appointment.</li>
                  <li>It does not store your booking data.</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
