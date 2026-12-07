import type { Metadata } from "next";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { ButtonLink } from "@/components/ui/button";
import { ResultGallery } from "@/components/ui/result-gallery";
import { BookingCta } from "@/components/booking-cta";
import { resultImages } from "@/lib/results";

export const metadata: Metadata = {
  title: "Facial Filler Before & After",
  description:
    "Facial filler before and after results published by Phoenix Medspa in Phoenix and Mesa, Arizona. Cheek, jawline, chin and lower-face balance. Individual results vary.",
  alternates: { canonical: "/facial-filler-gallery" },
};

const facial = resultImages.filter((image) => image.category === "Facial balance");

export default function FacialFillerGalleryPage() {
  return (
    <>
      <section className="bg-porcelain pb-14 pt-8 md:pb-20 md:pt-10">
        <div className="container-luxe">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Results", href: "/results" },
              { label: "Facial filler" },
            ]}
          />
          <div className="mt-8 grid gap-10 md:grid-cols-12 md:items-end">
            <div className="md:col-span-7">
              <p className="eyebrow mb-5">Facial filler · Before &amp; after</p>
              <h1 className="display-xl text-ink">
                Balance, restored{" "}
                <em className="font-light italic text-copper">quietly</em>.
              </h1>
              <p className="body-lg mt-7 max-w-xl text-muted">
                Filler is not only about adding volume. It is about support,
                proportion and the way light falls across the face. We assess the
                whole face before choosing an area or a product.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <ButtonLink href="/info-filler">
                  Dermal filler treatment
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
                  <span className="text-[10px] uppercase tracking-[0.16em] text-muted">Cheek / jawline</span>
                  <span className="text-sm text-copper">$749</span>
                </div>
                <p className="mt-3 text-xs leading-6 text-muted">
                  Published per-area pricing. The product and number of syringes
                  are confirmed after assessment. HA filler can be dissolved;
                  Sculptra and Radiesse cannot.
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
          <ResultGallery images={facial} />
          <div className="mt-10 grid gap-6 border-t border-line pt-8 md:grid-cols-3">
            {[
              ["Support before volume", "Restoring structural support can do more than adding product to a single line."],
              ["Product matters", "Lips, cheeks and jawline need different filler qualities. One product does not fit every area."],
              ["Review, then refine", "We assess healing before adding more. Conservative treatment is easier to refine than to reverse."],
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
        title="A facial assessment, before a syringe."
        copy="We will map proportion, discuss product options and explain the difference between HA fillers and biostimulators before you decide."
        treatment="Dermal filler"
      />
    </>
  );
}
