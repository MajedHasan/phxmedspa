import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Star } from "lucide-react";
import { site } from "@/lib/site";

export function HomeHero() {
  return (
    <section className="relative overflow-hidden bg-porcelain">
      <div className="container-luxe grid gap-14 pb-16 pt-12 md:grid-cols-12 md:items-center md:gap-10 md:pb-24 md:pt-20 lg:pb-28">
        <div className="md:col-span-6 md:pr-6 lg:col-span-6">
          <p className="eyebrow mb-7">Physician-led aesthetics · Phoenix &amp; Mesa</p>
          <h1 className="display-xl text-ink">
            Refined results.
            <br />
            <em className="font-light italic text-copper">Never overdone.</em>
          </h1>
          <p className="body-lg mt-8 max-w-lg text-muted">
            Injectables, dermal fillers and regenerative skin treatments —
            planned by a physician, delivered by injectors who listen first.
            Natural-looking care, with the price explained before you begin.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link
              href="/book-now"
              className="group inline-flex min-h-14 items-center justify-between gap-8 bg-espresso px-7 text-[11px] font-medium uppercase tracking-[0.2em] text-ivory transition-colors hover:bg-copper"
            >
              Book a consultation
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
            <Link
              href="/treatments"
              className="group inline-flex min-h-14 items-center gap-3 px-2 text-[11px] font-medium uppercase tracking-[0.2em] text-espresso transition-colors hover:text-copper"
            >
              <span className="link-underline">Explore treatments</span>
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-line pt-6">
            <Link href="/#reviews" className="flex items-center gap-2.5">
              <span className="flex gap-0.5" aria-hidden="true">
                {[0, 1, 2, 3, 4].map((i) => (
                  <Star key={i} className="h-3.5 w-3.5 fill-copper text-copper" />
                ))}
              </span>
              <span className="text-xs text-espresso">
                <strong className="font-medium">{site.rating.value}</strong>
                <span className="text-muted"> · {site.rating.count} Google reviews</span>
              </span>
            </Link>
            <span className="hidden h-4 w-px bg-line sm:block" aria-hidden="true" />
            <p className="text-xs text-muted">Two Valley locations · Est. injectors</p>
          </div>
        </div>

        <div className="relative md:col-span-6 lg:pl-8">
          <div className="absolute -left-4 -top-4 hidden h-full w-full border border-clay md:block" aria-hidden="true" />
          <div className="relative aspect-[4/5] w-full overflow-hidden bg-sand">
            <Image
              src="/images/treatment-injector.jpg"
              alt="An injector at Phoenix Medspa performing a lip filler treatment for a patient"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 46vw"
              className="object-cover object-center"
            />
          </div>

          <div className="absolute -bottom-8 left-4 hidden w-40 border-[6px] border-porcelain bg-sand shadow-[0_18px_50px_rgba(44,34,28,0.16)] sm:block md:left-8 md:w-44">
            <div className="relative aspect-[4/5]">
              <Image
                src="/images/results-prf-ez-gel-02.jpg"
                alt="Under-eye PRF result published by Phoenix Medspa"
                fill
                sizes="180px"
                className="object-cover"
              />
            </div>
            <p className="bg-porcelain px-3 py-2 text-[9px] uppercase tracking-[0.14em] text-muted">
              PRF under-eye result
            </p>
          </div>

          <div className="mt-6 flex items-center justify-between gap-4 text-[10px] uppercase tracking-[0.18em] text-muted">
            <span>Lip filler · Phoenix Medspa</span>
            <span>Est. 2014</span>
          </div>
        </div>
      </div>

      <div className="border-y border-line bg-ivory">
        <div className="container-luxe grid grid-cols-2 divide-x divide-line md:grid-cols-4">
          {[
            ["Physician-led", "A DO on the team"],
            ["Two locations", "Phoenix & Mesa"],
            ["Published pricing", "Confirmed before treatment"],
            ["Conservative planning", "Your face, not a trend"],
          ].map(([title, copy], index) => (
            <div
              key={title}
              className={`px-4 py-5 md:px-7 md:py-6 ${index > 1 ? "border-t border-line md:border-t-0" : ""}`}
            >
              <p className="font-display text-lg text-ink md:text-xl">{title}</p>
              <p className="mt-0.5 text-[10px] uppercase tracking-[0.14em] text-muted">{copy}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
