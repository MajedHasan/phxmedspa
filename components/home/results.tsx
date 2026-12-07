import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { resultImages } from "@/lib/results";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

export function HomeResults() {
  const featured = resultImages.slice(0, 4);

  return (
    <section className="bg-ivory py-20 md:py-28">
      <div className="container-luxe">
        <SectionHeading
          eyebrow="Before & after"
          title={
            <>
              Results that look like{" "}
              <em className="font-light italic text-copper">you</em>, on a good day.
            </>
          }
          intro="A selection of results published by Phoenix Medspa. Every face is different; these are examples, not promises."
          link={{ label: "View all results", href: "/results" }}
        />

        <div className="mt-12 grid grid-cols-2 gap-3 md:mt-16 md:grid-cols-4 md:gap-5">
          {featured.map((image, index) => (
            <Reveal key={image.src} delay={index * 0.06}>
              <Link
                href="/results"
                className="group block"
                aria-label={`View ${image.category} results`}
              >
                <div className="relative aspect-[4/5] overflow-hidden bg-sand">
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    sizes="(max-width: 768px) 50vw, 25vw"
                    className="object-cover transition-transform duration-[900ms] group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-espresso/55 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                  <span className="absolute bottom-3 left-3 text-[9px] uppercase tracking-[0.16em] text-ivory opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                    {image.category}
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>

        <div className="mt-8 flex flex-col justify-between gap-4 border-t border-line pt-6 sm:flex-row sm:items-center">
          <p className="max-w-xl text-[11px] leading-5 text-muted">
            Images are reproduced from the clinic&apos;s published galleries.
            Individual results vary. A consultation is required to assess suitability.
          </p>
          <Link
            href="/results"
            className="group inline-flex shrink-0 items-center gap-3 text-[10px] uppercase tracking-[0.18em] text-espresso hover:text-copper"
          >
            <span className="link-underline">See the full gallery</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
