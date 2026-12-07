import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy & Medical Information",
  description:
    "Privacy notes, medical disclaimer and image/review attribution for the Phoenix Medspa redesign concept. Information about Netlify Forms and external booking.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <>
      <section className="bg-porcelain pb-12 pt-8 md:pb-16 md:pt-10">
        <div className="container-luxe">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Privacy" }]} />
          <div className="mt-8 max-w-3xl">
            <p className="eyebrow mb-5">Privacy &amp; medical information</p>
            <h1 className="display-xl text-ink">
              What this site is, and{" "}
              <em className="font-light italic text-copper">what it is not</em>.
            </h1>
            <p className="body-lg mt-7 text-muted">
              This website is an independent redesign concept for Phoenix Medspa.
              It is not the clinic&apos;s live site and is not operated by the
              clinic. The notes below explain data handling and the limits of the
              information shown.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-porcelain pb-20 md:pb-28">
        <div className="container-luxe grid gap-12 md:grid-cols-12 md:gap-16">
          <div className="md:col-span-3">
            <nav aria-label="Privacy sections" className="sticky top-32">
              <p className="eyebrow mb-4">Contents</p>
              <ul className="space-y-3 border-l border-line pl-4 text-xs leading-5">
                <li><a href="#concept" className="text-muted hover:text-copper">Concept status</a></li>
                <li><a href="#medical" className="text-muted hover:text-copper">Medical disclaimer</a></li>
                <li><a href="#forms" className="text-muted hover:text-copper">Forms &amp; data</a></li>
                <li><a href="#booking" className="text-muted hover:text-copper">External booking</a></li>
                <li><a href="#images" className="text-muted hover:text-copper">Images &amp; reviews</a></li>
                <li><a href="#accessibility" className="text-muted hover:text-copper">Accessibility</a></li>
              </ul>
            </nav>
          </div>

          <div className="prose-luxe md:col-span-8 md:col-start-5 max-w-2xl">
            <h2 id="concept" className="scroll-mt-28 font-display text-3xl text-ink">
              Concept status
            </h2>
            <p>
              This site was created as a redesign proposal for Phoenix Medspa. It
              is not affiliated with, endorsed by or operated by the clinic. The
              live site remains at{" "}
              <a
                href="https://phxmedspa.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-espresso underline decoration-line underline-offset-4 hover:text-copper"
              >
                phxmedspa.com
              </a>
              . Do not rely on this concept for current pricing, availability,
              hours or medical guidance.
            </p>
            <p>
              Business facts, practitioner biographies and prices were reproduced
              from the clinic&apos;s publicly published website material in
              November–December 2026. They can change without notice and should be
              confirmed directly with the clinic.
            </p>

            <h2 id="medical" className="scroll-mt-28 mt-12 font-display text-3xl text-ink">
              Medical disclaimer
            </h2>
            <p>
              Content on this site is general information, not medical advice,
              diagnosis or a recommendation for a specific person. Aesthetic
              treatments carry risks, and suitability can only be determined
              through an in-person assessment with a qualified practitioner. No
              website can guarantee a result.
            </p>
            <p>
              If you have an urgent medical concern, call emergency services or
              contact the clinic directly. Do not use the enquiry form for urgent
              symptoms. If you experience severe pain, blanching, vision changes or
              signs of infection after a treatment, seek urgent medical care.
            </p>

            <h2 id="forms" className="scroll-mt-28 mt-12 font-display text-3xl text-ink">
              Forms &amp; data
            </h2>
            <p>
              The contact form is designed for Netlify Forms and, when deployed,
              is processed by Netlify. It asks for your name, email, optional phone
              number, location preference, treatment interest, message and consent.
              Do not submit detailed medical history, photos or sensitive health
              information through the form.
            </p>
            <p>
              This concept does not include analytics, advertising pixels or
              third-party tracking scripts. Fonts are self-hosted through the
              Next.js font pipeline. The site does not set cookies of its own. A
              deployed host may process standard technical logs.
            </p>
            <p>
              If you are the clinic and would like the form connected to your own
              email, CRM or HIPAA-compliant intake system, that configuration is a
              deployment decision and should be reviewed before launch.
            </p>

            <h2 id="booking" className="scroll-mt-28 mt-12 font-display text-3xl text-ink">
              External booking
            </h2>
            <p>
              Booking links open Phoenix Medspa&apos;s existing scheduling system at{" "}
              <a
                href={site.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-espresso underline decoration-line underline-offset-4 hover:text-copper"
              >
                phxmedspa.com/book-now
              </a>
              . This redesign does not process, store or confirm bookings. The
              clinic&apos;s live site and booking provider handle any information
              you submit there under their own terms.
            </p>

            <h2 id="images" className="scroll-mt-28 mt-12 font-display text-3xl text-ink">
              Images &amp; reviews
            </h2>
            <p>
              Logo, practitioner portraits, treatment photographs and before/after
              images are reproduced from Phoenix Medspa&apos;s public website and
              galleries. They are used here to represent the clinic&apos;s real
              practice, not as stock imagery. Image publication consent is held by
              the clinic and should be reconfirmed before any public launch.
            </p>
            <p>
              Reviews are verbatim public Google reviews, attributed to their
              authors, with a rating snapshot dated November 2026. Review wording
              has not been edited. Ratings change and should be refreshed before
              launch.
            </p>

            <h2 id="accessibility" className="scroll-mt-28 mt-12 font-display text-3xl text-ink">
              Accessibility
            </h2>
            <p>
              This concept aims to follow WCAG 2.2 AA principles: semantic
              landmarks, keyboard-operable menus and galleries, visible focus
              states, reduced-motion support, meaningful alt text and sufficient
              colour contrast. Accessibility is an ongoing process, and the site
              has not been externally audited. If you encounter a barrier, contact
              the clinic so it can be addressed.
            </p>

            <p className="mt-12 border-t border-line pt-6 text-[11px] leading-6 text-muted">
              Last updated: December 2026. This page describes the redesign
              concept, not a formal privacy policy for Phoenix Medspa. The clinic
              should publish its own policy before a production launch.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
