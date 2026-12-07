import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { ButtonLink } from "@/components/ui/button";
import { ResultGallery } from "@/components/ui/result-gallery";
import { BookingCta } from "@/components/booking-cta";
import { resultImages } from "@/lib/results";

export const metadata: Metadata = {
  title: "Lip Filler Before & After",
  description:
    "Lip filler before and after results published by Phoenix Medspa in Phoenix and Mesa, Arizona. Conservative, proportion-led lip enhancement. Individual results vary.",
  alternates: { canonical: "/lips-gallery" },
};

const lips = resultImages.filter((image) => image.category === "Lips");

export default function LipsGalleryPage() {
  return (
    <>
      <section className="bg-porcelain pb-14 pt-8 md:pb-20 md:pt-10">
        <div className="container-luxe">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Results", href: "/results" },
              { label: "Lip filler" },
            ]}
          />
          <div className="mt-8 grid gap-10 md:grid-cols-12 md:items-end">
            <div className="md:col-span-7">
              <p className="eyebrow mb-5">Lip filler · Before &amp; after</p>
              <h1 className="display-xl text-ink">
                Lips, in{" "}
                <em className="font-light italic text-copper">proportion</em>.
              </h1>
              <p className="body-lg mt-7 max-w-xl text-muted">
                Our approach is shape and hydration first, volume second. We
                assess the whole face, choose a product suited to the lips and
                build gradually — so the result reads as your lips, not as filler.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <ButtonLink href="/info-filler">
                  Lip filler treatment
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </ButtonLink>
                <ButtonLink href="/book-now" variant="outline">
                  Book a consultation
                </ButtonLink>
              </div>
            </div>
            <div className="md:col-span-4 md:col-start-9">
              <div className="border-t border-line pt-5">
                <div className="flex items-baseline justify-between gap-4">
                  <span className="text-[10px] uppercase tracking-[0.16em] text-muted">Lip filler</span>
                  <span className="text-sm text-copper">$399 / $699</span>
                </div>
                <p className="mt-3 text-xs leading-6 text-muted">
                  Pricing depends on the product and amount used. Swelling is
                  expected for several days. Filler is not appropriate during
                  pregnancy or breastfeeding.
                </p>
                <Link
                  href="/info-filler#pricing"
                  className="mt-4 inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.16em] text-espresso hover:text-copper"
                >
                  Full pricing
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-porcelain pb-20 md:pb-28">
        <div className="container-luxe">
          <ResultGallery images={lips} />
          <div className="mt-10 grid gap-6 border-t border-line pt-8 md:grid-cols-3">
            {[
              ["Not a trend", "We do not chase a single lip shape. Proportions are planned around your face."],
              ["Staged, not rushed", "Where appropriate, we build over visits so swelling does not dictate the final result."],
              ["Reversible, if HA", "Hyaluronic acid filler can be dissolved. Ask which product is being used and why."],
            ].map(([title, copy]) => (
              <div key={title}>
                <p className="font-display text-xl text-ink">{title}</p>
                <p className="mt-2 text-xs leading-5 text-muted">{copy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <BookingCta
        title="Thinking about your lips?"
        copy="Bring references if you have them. We will talk about shape, proportion, product and cost — and tell you if filler is not the right answer."
        treatment="Lip filler"
      />
    </>
  );
}
