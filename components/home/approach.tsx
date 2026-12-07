import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";

export function HomeApproach() {
  return (
    <section className="overflow-hidden bg-porcelain py-20 md:py-28">
      <div className="container-luxe grid gap-14 md:grid-cols-12 md:gap-10">
        <Reveal className="md:col-span-5">
          <p className="eyebrow mb-6">Our approach</p>
          <h2 className="display-lg text-ink">
            Aesthetic care should feel{" "}
            <em className="font-light italic text-copper">considered</em>, not
            rushed.
          </h2>
          <div className="relative mt-10 hidden aspect-[5/6] w-full max-w-sm overflow-hidden bg-sand md:block">
            <Image
              src="/images/treatment-dr-paul.jpg"
              alt="Dr. Paul Dillaway performing an injectable treatment at Phoenix Medspa"
              fill
              sizes="(max-width: 1024px) 40vw, 380px"
              className="object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-espresso/70 to-transparent p-5 pt-16">
              <p className="text-[10px] uppercase tracking-[0.18em] text-ivory/80">
                Dr. Paul Dillaway, DO
              </p>
              <p className="mt-1 text-xs text-ivory/60">Aesthetic injections · Phoenix &amp; Miami</p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="md:col-span-6 md:col-start-7 md:pt-16">
          <div className="prose-luxe max-w-xl">
            <p className="lead">
              The best aesthetic work is not the work people notice. It is the
              version of you that looks rested, balanced and like yourself.
            </p>
            <p>
              Phoenix Medspa is a boutique, injector-led practice with locations
              inside Salon Boutique in Phoenix and Mesa. Every plan begins with
              an assessment: your facial proportions, your movement, your
              history, and what you actually want to change.
            </p>
            <p>
              We do not sell packages you do not need or promise results the
              treatment cannot deliver. We explain the options, the limitations
              and the price — then let you decide, without pressure.
            </p>
          </div>

          <div className="mt-10 grid gap-px bg-line sm:grid-cols-3">
            {[
              ["01", "Assess", "Facial mapping and a full health history before product is chosen."],
              ["02", "Plan", "A conservative plan, with alternatives and a written cost."],
              ["03", "Review", "A follow-up to assess healing, balance and next steps."],
            ].map(([number, title, copy]) => (
              <div key={number} className="bg-porcelain p-5">
                <span className="text-[10px] tracking-[0.18em] text-copper">{number}</span>
                <p className="mt-3 font-display text-xl text-ink">{title}</p>
                <p className="mt-2 text-xs leading-5 text-muted">{copy}</p>
              </div>
            ))}
          </div>

          <Link
            href="/about"
            className="group mt-9 inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.18em] text-espresso transition-colors hover:text-copper"
          >
            <span className="link-underline">How we work</span>
            <ArrowUpRight
              className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
