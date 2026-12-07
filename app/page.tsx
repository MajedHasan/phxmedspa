import type { Metadata } from "next";
import { HomeHero } from "@/components/home/hero";
import { HomeApproach } from "@/components/home/approach";
import { TreatmentIndex } from "@/components/home/treatment-index";
import { HomeResults } from "@/components/home/results";
import { HomeTeam } from "@/components/home/team";
import { HomeReviews } from "@/components/home/reviews";
import { HomePricing } from "@/components/home/pricing";
import { HomeSpecials } from "@/components/home/specials";
import { HomeLocations } from "@/components/home/locations";
import { HomeFaq } from "@/components/home/faq";
import { BookingCta } from "@/components/booking-cta";
import { SectionHeading } from "@/components/ui/section-heading";

export const metadata: Metadata = {
  title: "Phoenix Medspa | Physician-Led Injectables, Fillers & Skin Care",
  description:
    "Physician-led Botox, dermal fillers, PRP/PRF microneedling and skin treatments in Phoenix and Mesa, Arizona. Transparent pricing and natural-looking results.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <HomeApproach />

      <section className="bg-ivory py-20 md:py-28">
        <div className="container-luxe">
          <SectionHeading
            eyebrow="The treatment menu"
            title={
              <>
                Start with the concern.{" "}
                <em className="font-light italic text-copper">We will find the treatment.</em>
              </>
            }
            intro="You do not need to know the product name. Tell us what you notice and what you would like to change; we will explain which options are appropriate — and which are not."
            link={{ label: "Full treatment menu", href: "/treatments" }}
          />
          <div className="mt-12 md:mt-16">
            <TreatmentIndex />
          </div>
        </div>
      </section>

      <HomeResults />
      <HomeTeam />
      <HomeReviews />
      <HomePricing />
      <HomeSpecials />
      <HomeLocations />
      <HomeFaq />
      <BookingCta />
    </>
  );
}
