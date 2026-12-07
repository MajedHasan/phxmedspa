import { Star } from "lucide-react";
import { reviews } from "@/lib/reviews";
import { site } from "@/lib/site";
import { Reveal } from "@/components/ui/reveal";

export function HomeReviews() {
  const [featured, ...rest] = reviews;

  return (
    <section id="reviews" className="scroll-mt-28 bg-plum py-20 text-ivory md:py-28">
      <div className="container-luxe">
        <Reveal className="grid gap-8 border-b border-ivory/15 pb-10 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8">
            <p className="eyebrow eyebrow-light mb-5">In their words</p>
            <h2 className="display-lg max-w-2xl text-ivory">
              The best referral is a patient who feels{" "}
              <em className="font-light italic text-gold">heard</em>.
            </h2>
          </div>
          <div className="md:col-span-4 md:text-right">
            <div className="flex items-center gap-1.5 md:justify-end" aria-hidden="true">
              {[0, 1, 2, 3, 4].map((i) => (
                <Star key={i} className="h-4 w-4 fill-gold text-gold" />
              ))}
            </div>
            <p className="mt-2 font-display text-4xl text-ivory">
              {site.rating.value}
              <span className="ml-2 font-sans text-xs uppercase tracking-[0.16em] text-ivory/50">
                / 5
              </span>
            </p>
            <p className="mt-1 text-[10px] uppercase tracking-[0.16em] text-ivory/45">
              {site.rating.count} Google reviews · as of {site.rating.asOf}
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.08} className="grid gap-10 pt-12 md:grid-cols-12 md:gap-14">
          <figure className="md:col-span-6">
            <span className="font-display text-7xl leading-none text-gold/40" aria-hidden="true">
              &ldquo;
            </span>
            <blockquote className="-mt-6 font-display text-2xl leading-[1.45] text-ivory/90 md:text-[1.75rem]">
              {featured.quote}
            </blockquote>
            <figcaption className="mt-6 flex items-center gap-3 text-[10px] uppercase tracking-[0.16em] text-ivory/50">
              <span className="h-px w-8 bg-gold/60" aria-hidden="true" />
              {featured.name} · {featured.source}
            </figcaption>
          </figure>

          <div className="grid gap-8 md:col-span-6 md:grid-cols-1">
            {rest.slice(0, 2).map((review) => (
              <figure key={review.name} className="border-t border-ivory/15 pt-6">
                <blockquote className="text-sm leading-7 text-ivory/70">
                  &ldquo;{review.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-3 text-[10px] uppercase tracking-[0.16em] text-ivory/40">
                  {review.name} · {review.source}
                </figcaption>
              </figure>
            ))}
          </div>
        </Reveal>

        <p className="mt-12 max-w-3xl text-[10px] leading-5 text-ivory/35">
          Reviews are verbatim public Google reviews and are attributed to their
          authors. Ratings are a snapshot from {site.rating.asOf} and can change.
          We do not edit review wording or present reviews as clinical evidence.
        </p>
      </div>
    </section>
  );
}
