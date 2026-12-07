import type { Metadata } from "next";
import { ArrowUpRight, Check, CreditCard, ExternalLink } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { BookingCta } from "@/components/booking-cta";
import { ButtonLink } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Payment Plans & Financing",
  description:
    "Payment options at Phoenix Medspa: Cherry payment plans, CareCredit, major cards, Apple Pay, Venmo, Zelle and cash. Alle and Aspire rewards accepted.",
  alternates: { canonical: "/financing" },
};

export default function FinancingPage() {
  return (
    <>
      <section className="bg-porcelain pb-14 pt-8 md:pb-20 md:pt-10">
        <div className="container-luxe">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Financing" }]} />
          <div className="mt-8 grid gap-10 md:grid-cols-12 md:items-end">
            <div className="md:col-span-7">
              <p className="eyebrow mb-5">Payment &amp; financing</p>
              <h1 className="display-xl text-ink">
                Pay in a way that{" "}
                <em className="font-light italic text-copper">works for you</em>.
              </h1>
              <p className="body-lg mt-7 max-w-xl text-muted">
                Aesthetic treatment is an elective expense, and it should be
                planned like one. Phoenix Medspa accepts several payment methods
                and offers third-party financing. Approval, rates and terms are
                set by the provider — not by the clinic.
              </p>
            </div>
            <div className="md:col-span-4 md:col-start-9">
              <ButtonLink href="/book-now" className="w-full">
                Book a consultation
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
              <p className="mt-3 text-[10px] leading-5 text-muted">
                Ask for a written plan and total cost before treatment.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-porcelain pb-20 md:pb-28">
        <div className="container-luxe grid gap-6 lg:grid-cols-2">
          <article className="flex flex-col border border-line bg-ivory p-7 md:p-9">
            <div className="flex items-center justify-between gap-4">
              <p className="text-[10px] uppercase tracking-[0.18em] text-copper">Third-party financing</p>
              <CreditCard className="h-5 w-5 text-copper" aria-hidden="true" />
            </div>
            <h2 className="mt-5 font-display text-4xl text-ink">Cherry</h2>
            <p className="mt-4 text-sm leading-6 text-muted">
              Cherry offers patient financing with instant decisions and the
              possibility of 0% APR plans. The clinic states that applying does
              not perform a hard credit check and that approval can be for up to
              $35,000.
            </p>
            <ul className="mt-6 space-y-3">
              {[
                "Apply online in minutes; decision typically instant",
                "0% APR plans may be available, subject to approval",
                "No physical card; payments are managed online",
                "Terms are set by Cherry, not guaranteed by the clinic",
              ].map((item) => (
                <li key={item} className="flex gap-3 text-sm leading-6 text-espresso">
                  <Check className="mt-1 h-3.5 w-3.5 shrink-0 text-copper" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
            <a
              href="https://pay.withcherry.com/phoenix-medspa-"
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-auto inline-flex min-h-12 items-center justify-between gap-4 border border-espresso/25 px-5 pt-0 text-[10px] uppercase tracking-[0.18em] text-espresso transition-colors hover:border-espresso hover:bg-espresso hover:text-ivory"
            >
              <span className="py-4">Check Cherry pre-approval</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <p className="mt-3 text-[10px] leading-5 text-muted">
              Opens Phoenix Medspa&apos;s Cherry application in a new tab. Review
              the provider&apos;s terms before applying.
            </p>
          </article>

          <article className="flex flex-col border border-line bg-ivory p-7 md:p-9">
            <div className="flex items-center justify-between gap-4">
              <p className="text-[10px] uppercase tracking-[0.18em] text-copper">Health &amp; wellness credit</p>
              <CreditCard className="h-5 w-5 text-copper" aria-hidden="true" />
            </div>
            <h2 className="mt-5 font-display text-4xl text-ink">CareCredit</h2>
            <p className="mt-4 text-sm leading-6 text-muted">
              The clinic accepts the CareCredit credit card. CareCredit is a
              health and wellness credit card accepted at many providers; rates
              and promotional terms are set by CareCredit.
            </p>
            <ul className="mt-6 space-y-3">
              {[
                "Use at Phoenix Medspa and other participating providers",
                "Apply online; approval and terms are decided by CareCredit",
                "Promotional financing may be available, subject to eligibility",
                "Not a guarantee of credit or of a particular rate",
              ].map((item) => (
                <li key={item} className="flex gap-3 text-sm leading-6 text-espresso">
                  <Check className="mt-1 h-3.5 w-3.5 shrink-0 text-copper" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
            <a
              href="https://www.carecredit.com"
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-auto inline-flex min-h-12 items-center justify-between gap-4 border border-espresso/25 px-5 text-[10px] uppercase tracking-[0.18em] text-espresso transition-colors hover:border-espresso hover:bg-espresso hover:text-ivory"
            >
              <span className="py-4">Visit CareCredit</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <p className="mt-3 text-[10px] leading-5 text-muted">
              Opens carecredit.com in a new tab. Phoenix Medspa does not control
              CareCredit&apos;s approval or terms.
            </p>
          </article>
        </div>

        <div className="container-luxe mt-10 grid gap-10 border-t border-line pt-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="eyebrow mb-4">At the clinic</p>
            <h2 className="display-md text-ink">Other ways to pay.</h2>
          </div>
          <div className="md:col-span-6 md:col-start-7">
            <div className="grid gap-px bg-line sm:grid-cols-2">
              {[
                ["Major credit & debit cards", "Visa, Mastercard, American Express and Discover."],
                ["Apple Pay", "Contactless payment at the clinic."],
                ["Venmo & Zelle", "Ask for the clinic's payment details at checkout."],
                ["Cash", "Accepted; ask for a receipt."],
                ["Alle rewards", "Galderma's rewards programme, where eligible."],
                ["Aspire rewards", "Allergan's rewards programme, where eligible."],
              ].map(([title, copy]) => (
                <div key={title} className="bg-porcelain p-5">
                  <p className="font-display text-lg text-ink">{title}</p>
                  <p className="mt-1 text-xs leading-5 text-muted">{copy}</p>
                </div>
              ))}
            </div>
            <p className="mt-5 text-[10px] leading-5 text-muted">
              Payment methods and rewards participation are reproduced from the
              clinic&apos;s published information and may change. Confirm at
              checkout. This page is not financial advice.
            </p>
          </div>
        </div>
      </section>

      <BookingCta
        eyebrow="Plan before you treat"
        title="Know the total before you decide."
        copy="We will give you a written plan and price. If financing is part of your decision, apply before your appointment so you know what is available."
      />
    </>
  );
}
