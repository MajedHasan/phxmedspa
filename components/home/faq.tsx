import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { consultationFaqs } from "@/lib/faqs";
import { FaqAccordion } from "@/components/ui/faq-accordion";
import { Reveal } from "@/components/ui/reveal";

export function HomeFaq() {
  return (
    <section className="bg-porcelain py-20 md:py-28">
      <div className="container-luxe grid gap-12 md:grid-cols-12 md:gap-16">
        <Reveal className="md:col-span-4">
          <p className="eyebrow mb-5">Before you book</p>
          <h2 className="display-lg text-ink">
            Questions, answered{" "}
            <em className="font-light italic text-copper">plainly</em>.
          </h2>
          <p className="mt-6 text-sm leading-7 text-muted">
            If something is not covered here, call or text us. We would rather
            answer a question before you book than have you guess.
          </p>
          <Link
            href="/faq"
            className="group mt-7 inline-flex items-center gap-3 text-[10px] uppercase tracking-[0.18em] text-espresso hover:text-copper"
          >
            <span className="link-underline">All frequently asked questions</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </Reveal>

        <Reveal delay={0.08} className="md:col-span-7 md:col-start-6">
          <FaqAccordion items={consultationFaqs} />
        </Reveal>
      </div>
    </section>
  );
}
