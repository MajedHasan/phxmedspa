import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { site } from "@/lib/site";
import { Reveal } from "@/components/ui/reveal";

export function BookingCta({
  eyebrow = "Your next step",
  title = "A consultation, without the pressure.",
  copy = "Tell us what you are considering and what you want to understand. We will assess suitability, explain the options and give you a clear price before you commit.",
  treatment,
}: {
  eyebrow?: string;
  title?: string;
  copy?: string;
  treatment?: string;
}) {
  return (
    <section className="bg-espresso text-ivory">
      <div className="container-luxe grid gap-12 py-20 md:grid-cols-12 md:py-28">
        <Reveal className="md:col-span-7">
          <p className="eyebrow eyebrow-light mb-6">{eyebrow}</p>
          <h2 className="display-lg max-w-2xl text-ivory">{title}</h2>
          <p className="body-lg mt-6 max-w-xl text-ivory/65">{copy}</p>
        </Reveal>
        <Reveal delay={0.1} className="flex flex-col justify-end gap-5 md:col-span-5 md:items-end">
          {treatment && (
            <p className="mb-2 text-[11px] uppercase tracking-[0.18em] text-ivory/45">
              Considering: {treatment}
            </p>
          )}
          <Link
            href="/book-now"
            className="group inline-flex min-h-14 w-full items-center justify-between gap-6 rounded-[2px] bg-ivory px-7 text-espresso transition-colors hover:bg-gold md:w-auto md:min-w-80"
          >
            <span className="text-[11px] font-medium uppercase tracking-[0.2em]">
              Book an appointment
            </span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
          <a
            href={site.phoneHref}
            className="inline-flex items-center gap-3 text-sm text-ivory/70 transition-colors hover:text-ivory"
          >
            <Phone className="h-3.5 w-3.5" aria-hidden="true" />
            Or call or text {site.phoneDisplay}
          </a>
        </Reveal>
      </div>
    </section>
  );
}
