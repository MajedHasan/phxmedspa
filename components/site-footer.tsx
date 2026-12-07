import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { footerNav, site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="bg-espresso text-ivory">
      <div className="container-luxe py-16 md:py-20">
        <div className="grid gap-12 border-b border-ivory/15 pb-14 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link href="/" className="inline-flex items-center gap-4" aria-label="Phoenix Medspa — home">
              <Image
                src="/brand/logo-mark.png"
                alt=""
                width={56}
                height={56}
                className="h-12 w-12 object-contain"
              />
              <span className="flex flex-col leading-none">
                <span className="font-display text-2xl tracking-[0.16em] text-ivory">PHOENIX</span>
                <span className="mt-1 text-[8px] uppercase tracking-[0.42em] text-gold">Medspa</span>
              </span>
            </Link>
            <p className="mt-7 max-w-sm text-sm leading-7 text-ivory/60">
              Physician-led aesthetic care in Phoenix and Mesa. Conservative
              treatment planning, transparent pricing, and injectors who listen
              before they recommend.
            </p>
            <Link
              href="/book-now"
              className="group mt-8 inline-flex items-center gap-3 border-b border-ivory/30 pb-2 text-[11px] uppercase tracking-[0.2em] text-ivory transition-colors hover:border-gold hover:text-gold"
            >
              Book an appointment
              <ArrowUpRight
                className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>

          <div className="md:col-span-2">
            <h3 className="mb-5 text-[10px] font-medium uppercase tracking-[0.22em] text-ivory/45">
              Treatments
            </h3>
            <ul className="space-y-2.5">
              {footerNav.treatments.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-[13px] text-ivory/70 transition-colors hover:text-ivory"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <h3 className="mb-5 text-[10px] font-medium uppercase tracking-[0.22em] text-ivory/45">
              Practice
            </h3>
            <ul className="space-y-2.5">
              {footerNav.practice.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-[13px] text-ivory/70 transition-colors hover:text-ivory"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="mb-5 text-[10px] font-medium uppercase tracking-[0.22em] text-ivory/45">
              Visit &amp; contact
            </h3>
            <div className="space-y-4 text-[13px] text-ivory/70">
              {site.locations.map((location) => (
                <p key={location.id} className="flex gap-3">
                  <MapPin className="mt-1 h-3.5 w-3.5 shrink-0 text-gold" aria-hidden="true" />
                  <span>
                    <span className="block text-ivory/90">{location.name}</span>
                    {location.street}
                    <br />
                    {location.city}, {location.state} {location.zip}
                  </span>
                </p>
              ))}
              <a
                href={site.phoneHref}
                className="flex items-center gap-3 transition-colors hover:text-ivory"
              >
                <Phone className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                {site.phoneDisplay}
              </a>
              <a
                href={site.emailHref}
                className="flex items-center gap-3 break-all transition-colors hover:text-ivory"
              >
                <Mail className="h-3.5 w-3.5 shrink-0 text-gold" aria-hidden="true" />
                {site.email}
              </a>
            </div>
            <ul className="mt-5 space-y-2 border-t border-ivory/10 pt-4">
              {footerNav.visit.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-[12px] text-ivory/55 transition-colors hover:text-ivory"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-4 pt-7 text-[10px] uppercase tracking-[0.14em] text-ivory/35 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} Phoenix Medspa. All rights reserved.</p>
          <p className="normal-case tracking-normal">
            Independent redesign concept. Not the live website of Phoenix Medspa.
          </p>
          <Link href="/privacy" className="transition-colors hover:text-ivory/70">
            Privacy &amp; medical information
          </Link>
        </div>
      </div>
    </footer>
  );
}
