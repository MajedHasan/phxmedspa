import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone, Clock } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { InquiryForm } from "@/components/inquiry-form";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Phoenix Medspa in Phoenix and Mesa, Arizona. Call or text (480) 326-7477, email PhxMedSpa@gmail.com, or send a non-urgent enquiry.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <section className="bg-porcelain pb-14 pt-8 md:pb-20 md:pt-10">
        <div className="container-luxe">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Contact" }]} />
          <div className="mt-8 grid gap-10 md:grid-cols-12 md:items-end">
            <div className="md:col-span-7">
              <p className="eyebrow mb-5">Contact</p>
              <h1 className="display-xl text-ink">
                Ask first.{" "}
                <em className="font-light italic text-copper">Book when you are ready.</em>
              </h1>
              <p className="body-lg mt-7 max-w-xl text-muted">
                Questions about a treatment, a price or whether you are a suitable
                candidate? Call, text or send a non-urgent enquiry. We will reply
                with a straight answer — and tell you when a consultation is the
                better next step.
              </p>
            </div>
            <div className="md:col-span-4 md:col-start-9">
              <a
                href={site.phoneHref}
                className="flex min-h-16 items-center gap-4 bg-espresso px-6 text-ivory transition-colors hover:bg-copper"
              >
                <Phone className="h-5 w-5" aria-hidden="true" />
                <span>
                  <span className="block text-[9px] uppercase tracking-[0.18em] text-ivory/55">
                    Call or text
                  </span>
                  <span className="text-lg tracking-wide">{site.phoneDisplay}</span>
                </span>
              </a>
              <p className="mt-3 text-[10px] leading-5 text-muted">
                Not for emergencies. For urgent symptoms after treatment, contact
                the clinic or seek emergency care.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-porcelain pb-20 md:pb-28">
        <div className="container-luxe grid gap-12 md:grid-cols-12 md:gap-14">
          <div className="md:col-span-5">
            <div className="grid gap-px bg-line">
              <a
                href={site.phoneHref}
                className="group flex items-start gap-4 bg-ivory p-6 transition-colors hover:bg-porcelain"
              >
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-copper" aria-hidden="true" />
                <span>
                  <span className="block text-[10px] uppercase tracking-[0.16em] text-muted">
                    Call or text
                  </span>
                  <span className="mt-1 block text-lg text-espresso group-hover:text-copper">
                    {site.phoneDisplay}
                  </span>
                </span>
              </a>
              <a
                href={site.emailHref}
                className="group flex items-start gap-4 bg-ivory p-6 transition-colors hover:bg-porcelain"
              >
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-copper" aria-hidden="true" />
                <span>
                  <span className="block text-[10px] uppercase tracking-[0.16em] text-muted">
                    Email
                  </span>
                  <span className="mt-1 block break-all text-sm text-espresso group-hover:text-copper">
                    {site.email}
                  </span>
                </span>
              </a>
              <div className="flex items-start gap-4 bg-ivory p-6">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-copper" aria-hidden="true" />
                <span>
                  <span className="block text-[10px] uppercase tracking-[0.16em] text-muted">
                    Hours
                  </span>
                  <span className="mt-1 block text-sm leading-6 text-espresso">
                    Not published on this concept. Confirm availability through the
                    booking system or by phone.
                  </span>
                </span>
              </div>
            </div>

            <div className="mt-8 border-t border-line pt-6">
              <p className="eyebrow mb-4">Locations</p>
              <div className="space-y-5">
                {site.locations.map((location) => (
                  <div key={location.id} className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-copper" aria-hidden="true" />
                    <div>
                      <p className="text-sm text-espresso">
                        {location.name} · {location.descriptor}
                      </p>
                      <address className="mt-1 not-italic text-xs leading-6 text-muted">
                        {location.street}
                        <br />
                        {location.city}, {location.state} {location.zip}
                      </address>
                      <a
                        href={location.mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-1 inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.14em] text-espresso hover:text-copper"
                      >
                        Directions
                        <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                ))}
              </div>
              <Link
                href="/locations"
                className="mt-6 inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.16em] text-espresso hover:text-copper"
              >
                Location details
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-8 border border-line bg-sand/50 p-5">
              <p className="text-[10px] uppercase tracking-[0.16em] text-copper">
                Ready to book?
              </p>
              <p className="mt-2 text-xs leading-6 text-muted">
                Online booking shows current availability by location and
                treatment. If you are unsure what to select, call us first.
              </p>
              <Link
                href="/book-now"
                className="mt-4 inline-flex min-h-11 items-center gap-2 bg-espresso px-5 text-[10px] uppercase tracking-[0.18em] text-ivory transition-colors hover:bg-copper"
              >
                Booking information
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="md:col-span-6 md:col-start-7">
            <div className="mb-6">
              <p className="eyebrow mb-3">Non-urgent enquiry</p>
              <h2 className="font-display text-4xl text-ink">Send a question.</h2>
              <p className="mt-3 max-w-lg text-sm leading-7 text-muted">
                Tell us what you are considering and what you would like to
                understand. Do not include detailed medical history, photos or
                sensitive information — we will collect what we need privately.
              </p>
            </div>
            <InquiryForm />
          </div>
        </div>
      </section>
    </>
  );
}
