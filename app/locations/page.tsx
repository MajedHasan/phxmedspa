import type { Metadata } from "next";
import { ArrowRight, ArrowUpRight, MapPin, Phone, Mail } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { BookingCta } from "@/components/booking-cta";
import { ButtonLink } from "@/components/ui/button";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Locations in Phoenix & Mesa, AZ",
  description:
    "Visit Phoenix Medspa at 3115 E Indian School Rd, Suite 51, Phoenix, AZ 85016, or 1061 N Dobson Rd, #110, Suite 5, Mesa, AZ 85201. Both inside Salon Boutique.",
  alternates: { canonical: "/locations" },
};

const directions: Record<string, { landmark: string; parking: string; access: string }> = {
  phoenix: {
    landmark: "Inside Salon Boutique on East Indian School Road, in the Arcadia area.",
    parking: "Use the Salon Boutique parking area; the suite is accessed from within the salon building.",
    access: "By appointment. Call or text when you arrive if you need help finding the suite.",
  },
  mesa: {
    landmark: "Inside Salon Boutique on North Dobson Road, near West Rio Salado Parkway.",
    parking: "Use the salon parking area; Suite 5 is accessed from within the building.",
    access: "By appointment. Call or text when you arrive if you need help finding the suite.",
  },
};

export default function LocationsPage() {
  return (
    <>
      <section className="bg-porcelain pb-14 pt-8 md:pb-20 md:pt-10">
        <div className="container-luxe">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Locations" }]} />
          <div className="mt-8 grid gap-10 md:grid-cols-12 md:items-end">
            <div className="md:col-span-7">
              <p className="eyebrow mb-5">Visit</p>
              <h1 className="display-xl text-ink">
                Two Valley locations.{" "}
                <em className="font-light italic text-copper">One standard of care</em>.
              </h1>
              <p className="body-lg mt-7 max-w-xl text-muted">
                Phoenix and Mesa, both inside Salon Boutique. Appointments are by
                booking, so you are seen at your time, by your injector, without a
                crowded waiting room.
              </p>
            </div>
            <div className="md:col-span-4 md:col-start-9">
              <ButtonLink href="/book-now" className="w-full">
                Book an appointment
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
              <p className="mt-3 text-[10px] leading-5 text-muted">
                Choose Phoenix or Mesa in the booking system.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-porcelain pb-20 md:pb-28">
        <div className="container-luxe grid gap-6 lg:grid-cols-2">
          {site.locations.map((location) => {
            const detail = directions[location.id];

            return (
              <article
                key={location.id}
                id={location.id}
                className="scroll-mt-28 border border-line bg-ivory"
              >
                <div className="border-b border-line p-7 md:p-9">
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-[10px] uppercase tracking-[0.18em] text-copper">
                      {location.descriptor}
                    </span>
                    <MapPin className="h-4 w-4 text-copper" aria-hidden="true" />
                  </div>
                  <h2 className="mt-5 font-display text-5xl text-ink md:text-6xl">
                    {location.name}
                  </h2>
                  <address className="mt-4 not-italic text-sm leading-7 text-muted">
                    {location.street}
                    <br />
                    {location.city}, {location.state} {location.zip}
                  </address>
                  <p className="mt-4 text-[11px] uppercase tracking-[0.14em] text-espresso">
                    {location.practitioners}
                  </p>
                </div>

                <div className="space-y-5 p-7 md:p-9">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.16em] text-muted">Setting</p>
                    <p className="mt-1.5 text-sm leading-6 text-espresso">{detail.landmark}</p>
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.16em] text-muted">Parking</p>
                    <p className="mt-1.5 text-sm leading-6 text-espresso">{detail.parking}</p>
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.16em] text-muted">Arrival</p>
                    <p className="mt-1.5 text-sm leading-6 text-espresso">{detail.access}</p>
                  </div>

                  <div className="flex flex-wrap gap-3 border-t border-line pt-5">
                    <a
                      href={location.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center gap-2 border border-espresso/25 px-5 text-[10px] uppercase tracking-[0.18em] text-espresso transition-colors hover:border-espresso hover:bg-espresso hover:text-ivory"
                    >
                      Directions
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                    <a
                      href={site.phoneHref}
                      className="inline-flex min-h-11 items-center gap-2 px-2 text-[10px] uppercase tracking-[0.18em] text-muted transition-colors hover:text-espresso"
                    >
                      <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                      Call or text
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="container-luxe mt-10 grid gap-8 border-t border-line pt-8 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="eyebrow mb-4">Before you visit</p>
            <h2 className="font-display text-3xl text-ink">Practical notes.</h2>
          </div>
          <div className="md:col-span-6 md:col-start-7">
            <ul className="space-y-4">
              {[
                "Appointments are by booking. Please do not walk in expecting availability.",
                "Opening hours are not published on this concept. Confirm current availability through the booking system or by phone.",
                "If you are running late, call or text. Time is reserved for each patient and late arrival may shorten your appointment.",
                "For treatment questions, call or text (480) 326-7477. For urgent symptoms after treatment, contact the clinic or seek emergency care.",
              ].map((item) => (
                <li key={item} className="border-b border-line/70 pb-4 text-sm leading-6 text-muted last:border-b-0">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-sand/60 py-16 md:py-20">
        <div className="container-luxe grid gap-8 md:grid-cols-12 md:items-center">
          <div className="md:col-span-6">
            <p className="eyebrow mb-4">Contact</p>
            <h2 className="display-md text-ink">Questions before you book?</h2>
          </div>
          <div className="md:col-span-6 md:flex md:justify-end">
            <div className="flex flex-col gap-4 sm:flex-row sm:gap-8">
              <a
                href={site.phoneHref}
                className="group flex items-center gap-3 text-espresso hover:text-copper"
              >
                <Phone className="h-4 w-4 text-copper" aria-hidden="true" />
                <span>
                  <span className="block text-[9px] uppercase tracking-[0.16em] text-muted">Call or text</span>
                  <span className="text-sm">{site.phoneDisplay}</span>
                </span>
              </a>
              <a
                href={site.emailHref}
                className="group flex items-center gap-3 text-espresso hover:text-copper"
              >
                <Mail className="h-4 w-4 text-copper" aria-hidden="true" />
                <span>
                  <span className="block text-[9px] uppercase tracking-[0.16em] text-muted">Email</span>
                  <span className="text-sm break-all">{site.email}</span>
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <BookingCta
        title="Choose the location that suits you."
        copy="Book Phoenix with Refel or Dr. Dillaway, or Mesa with Kelsey. The booking system shows current availability by location."
      />
    </>
  );
}
