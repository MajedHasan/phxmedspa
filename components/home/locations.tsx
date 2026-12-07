import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import { site } from "@/lib/site";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

export function HomeLocations() {
  return (
    <section className="bg-ivory py-20 md:py-28">
      <div className="container-luxe">
        <SectionHeading
          eyebrow="Where to find us"
          title={
            <>
              Two Valley locations.{" "}
              <em className="font-light italic text-copper">One standard of care.</em>
            </>
          }
          intro="Both locations are inside Salon Boutique — a quieter, more private setting than a traditional clinic floor. Book with the injector and location that suit you."
          link={{ label: "Location details", href: "/locations" }}
        />

        <div className="mt-12 grid gap-6 md:mt-16 md:grid-cols-2">
          {site.locations.map((location, index) => (
            <Reveal key={location.id} delay={index * 0.08}>
              <div className="group relative flex h-full flex-col justify-between overflow-hidden border border-line bg-porcelain p-7 md:p-10">
                <div
                  className="pointer-events-none absolute -right-6 -top-10 font-display text-[10rem] leading-none text-sand/60"
                  aria-hidden="true"
                >
                  {location.name.charAt(0)}
                </div>
                <div className="relative">
                  <div className="flex items-center gap-3">
                    <MapPin className="h-4 w-4 text-copper" aria-hidden="true" />
                    <span className="text-[10px] uppercase tracking-[0.18em] text-copper">
                      {location.descriptor}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-4xl text-ink md:text-5xl">
                    {location.name}
                  </h3>
                  <address className="mt-4 not-italic text-sm leading-6 text-muted">
                    {location.street}
                    <br />
                    {location.city}, {location.state} {location.zip}
                  </address>
                  <p className="mt-4 text-[11px] uppercase tracking-[0.14em] text-muted">
                    {location.practitioners}
                  </p>
                </div>

                <div className="relative mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-line pt-5">
                  <Link
                    href="/book-now"
                    className="group/link inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.18em] text-espresso hover:text-copper"
                  >
                    Book at {location.name}
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                  <a
                    href={location.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.18em] text-muted hover:text-espresso"
                  >
                    Directions
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <p className="mt-6 text-[10px] leading-5 text-muted">
          Appointments are by booking. Hours are not published here; confirm
          current availability through the booking system or by phone.
        </p>
      </div>
    </section>
  );
}
