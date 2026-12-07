import type { Metadata } from "next";
import { ArrowUpRight, Phone } from "lucide-react";
import Link from "next/link";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { BookingCta } from "@/components/booking-cta";
import { FaqAccordion } from "@/components/ui/faq-accordion";
import { fullFaqs } from "@/lib/faqs";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description:
    "Answers about consultations, safety, pricing, financing, locations and booking at Phoenix Medspa in Phoenix and Mesa, Arizona.",
  alternates: { canonical: "/faq" },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: fullFaqs.flatMap((group) =>
    group.items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  ),
};

export default function FaqPage() {
  return (
    <>
      <section className="bg-porcelain pb-14 pt-8 md:pb-16 md:pt-10">
        <div className="container-luxe">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "FAQ" }]} />
          <div className="mt-8 grid gap-10 md:grid-cols-12 md:items-end">
            <div className="md:col-span-7">
              <p className="eyebrow mb-5">Questions, answered</p>
              <h1 className="display-xl text-ink">
                The things people{" "}
                <em className="font-light italic text-copper">actually ask</em>.
              </h1>
              <p className="body-lg mt-7 max-w-xl text-muted">
                About consultations, safety, cost and what happens after
                treatment. If your question is not here, call or text — we would
                rather answer it before you book.
              </p>
            </div>
            <div className="md:col-span-4 md:col-start-9">
              <a
                href={site.phoneHref}
                className="flex min-h-14 items-center gap-3 border border-line bg-ivory px-5 transition-colors hover:border-espresso"
              >
                <Phone className="h-4 w-4 text-copper" aria-hidden="true" />
                <span>
                  <span className="block text-[9px] uppercase tracking-[0.16em] text-muted">
                    Call or text
                  </span>
                  <span className="text-sm text-espresso">{site.phoneDisplay}</span>
                </span>
              </a>
              <p className="mt-3 text-[10px] leading-5 text-muted">
                For urgent symptoms after treatment, contact the clinic or seek
                emergency care. Do not rely on a website form.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-porcelain pb-20 md:pb-28">
        <div className="container-luxe grid gap-12 md:grid-cols-12 md:gap-16">
          <aside className="md:col-span-3">
            <nav aria-label="FAQ sections" className="sticky top-32">
              <p className="eyebrow mb-4">On this page</p>
              <ul className="space-y-3 border-l border-line pl-4">
                {fullFaqs.map((group) => (
                  <li key={group.group}>
                    <a
                      href={`#${group.group.toLowerCase().replace(/[^a-z]+/g, "-")}`}
                      className="text-xs leading-5 text-muted transition-colors hover:text-copper"
                    >
                      {group.group}
                    </a>
                  </li>
                ))}
                <li>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-1.5 text-xs text-espresso hover:text-copper"
                  >
                    Ask us directly
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </Link>
                </li>
              </ul>
            </nav>
          </aside>

          <div className="md:col-span-8 md:col-start-5">
            <div className="space-y-14">
              {fullFaqs.map((group, index) => (
                <section
                  key={group.group}
                  id={group.group.toLowerCase().replace(/[^a-z]+/g, "-")}
                  className="scroll-mt-28"
                >
                  <div className="mb-4 flex items-baseline gap-4">
                    <span className="text-[10px] tracking-[0.18em] text-copper">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h2 className="display-md text-ink">{group.group}</h2>
                  </div>
                  <FaqAccordion items={group.items} />
                </section>
              ))}
            </div>

            <p className="mt-10 border-t border-line pt-6 text-[11px] leading-6 text-muted">
              Answers are general information and reflect the clinic&apos;s
              published material, not individual medical advice. Treatment
              suitability, risks and cost are confirmed at an in-person
              consultation. Where the original website did not publish a policy,
              this concept does not invent one.
            </p>
          </div>
        </div>
      </section>

      <BookingCta
        eyebrow="Still deciding?"
        title="Bring the question to your consultation."
        copy="You do not need to arrive knowing which treatment you want. Tell us what you notice, and we will explain the options and the price."
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
    </>
  );
}
