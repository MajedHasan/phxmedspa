import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight, MapPin } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { BookingCta } from "@/components/booking-cta";
import { ButtonLink } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";

export const metadata: Metadata = {
  title: "Our Injectors | Meet the Phoenix Medspa Team",
  description:
    "Meet the Phoenix Medspa team: Dr. Paul Dillaway, DO, Refel Seleem, RN, and Kelsey Jueth, RN. Credentials, training and locations in Phoenix and Mesa, Arizona.",
  alternates: { canonical: "/team" },
};

const team = [
  {
    name: "Dr. Paul Dillaway",
    credential: "DO",
    role: "Family Medicine Physician · Aesthetic Injector",
    location: "Phoenix & Miami",
    image: "/team/dr-paul-dillaway.jpg",
    alt: "Portrait of Dr. Paul Dillaway, DO, of Phoenix Medspa",
    bio: [
      "Dr. Paul Dillaway is a family medicine physician who has been certified in cosmetic injectables since 2014. He trained at the National Laser Institute and has completed advanced injectable courses in 2018 and 2019.",
      "He graduated from Western University of Health Sciences, College of Osteopathic Medicine, and completed his residency at HonorHealth in 2017. He lives in Miami and travels to Phoenix monthly to treat patients.",
      "His approach is conservative: understand the movement and structure of the face, treat the minimum needed for a balanced result, and review before adding more.",
    ],
    facts: [
      "DO — Western University of Health Sciences",
      "Residency — HonorHealth, completed 2017",
      "Cosmetic injectables certification — National Laser Institute, 2014",
      "Advanced injectable courses — 2018, 2019",
    ],
    note: "Scheduling note: Dr. Dillaway lives in Miami and travels to Phoenix monthly. Confirm his Phoenix dates through the booking system or by phone.",
  },
  {
    name: "Refel Seleem",
    credential: "RN",
    role: "Registered Nurse Injector",
    location: "Phoenix",
    image: "/team/refel-seleem.png",
    alt: "Portrait of Refel Seleem, RN, injector at Phoenix Medspa",
    bio: [
      "Refel Seleem is a registered nurse who has worked as a travel nurse on a Progressive Care Unit since 2019. She earned her Bachelor of Nursing from the University of New Mexico.",
      "She completed aesthetic training at the Institute of Aesthetics in Scottsdale in May 2022 and has completed Allergan advanced courses. She treats patients at the Phoenix location.",
      "Patients describe her as thorough and reassuring — the kind of injector who explains each step and what to expect afterwards.",
    ],
    facts: [
      "RN — Bachelor of Nursing, University of New Mexico",
      "Travel nurse, Progressive Care Unit, since 2019",
      "Aesthetic certification — Institute of Aesthetics, Scottsdale, 2022",
      "Allergan advanced courses",
    ],
    note: "Sees patients at the Phoenix location.",
  },
  {
    name: "Kelsey Jueth",
    credential: "RN",
    role: "Registered Nurse Injector",
    location: "Mesa",
    image: "/team/kelsey-jueth.jpg",
    alt: "Portrait of Kelsey Jueth, RN, injector at Phoenix Medspa",
    bio: [
      "Kelsey Jueth is a registered nurse who earned her Bachelor of Nursing from North Dakota State University and spent four years in hospital-based medical care before moving into aesthetics.",
      "She completed aesthetic training at the Institute of Aesthetics in Scottsdale in May 2022 and has completed Allergan advanced courses. She treats patients at the Mesa location.",
      "Her practice is grounded in assessment and aftercare: what will be done, why, and what healing will look like.",
    ],
    facts: [
      "RN — Bachelor of Nursing, North Dakota State University",
      "Four years of hospital-based medical experience",
      "Aesthetic certification — Institute of Aesthetics, Scottsdale, 2022",
      "Allergan advanced courses",
    ],
    note: "Sees patients at the Mesa location.",
  },
];

export default function TeamPage() {
  return (
    <>
      <section className="bg-porcelain pb-16 pt-8 md:pb-20 md:pt-10">
        <div className="container-luxe">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "About", href: "/about" },
              { label: "Our injectors" },
            ]}
          />
          <div className="mt-8 grid gap-10 md:grid-cols-12 md:items-end">
            <div className="md:col-span-7">
              <p className="eyebrow mb-5">Our injectors</p>
              <h1 className="display-xl text-ink">
                The people behind{" "}
                <em className="font-light italic text-copper">the results</em>.
              </h1>
              <p className="body-lg mt-7 max-w-xl text-muted">
                A physician and two registered nurse injectors. You will know who
                is treating you, where they trained and which location they work
                from — before you book.
              </p>
            </div>
            <div className="md:col-span-4 md:col-start-9">
              <ButtonLink href="/book-now" className="w-full">
                Book an appointment
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
              <p className="mt-3 text-[10px] leading-5 text-muted">
                Request a specific injector when booking, subject to availability.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-porcelain pb-20 md:pb-28">
        <div className="container-luxe space-y-16 md:space-y-24">
          {team.map((member, index) => (
            <Reveal key={member.name}>
              <article
                id={member.name.toLowerCase().replace(/[^a-z]+/g, "-")}
                className="grid scroll-mt-28 gap-8 border-t border-line pt-10 md:grid-cols-12 md:gap-12 md:pt-14"
              >
                <div className={`md:col-span-5 ${index % 2 === 1 ? "md:order-2" : ""}`}>
                  <div className="relative aspect-[4/5] overflow-hidden bg-sand">
                    <Image
                      src={member.image}
                      alt={member.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 40vw"
                      className="object-cover object-top"
                    />
                  </div>
                  <div className="mt-3 flex items-center justify-between gap-3 text-[9px] uppercase tracking-[0.14em] text-muted">
                    <span>{member.role}</span>
                    <span>{member.location}</span>
                  </div>
                </div>

                <div className={`md:col-span-6 md:col-start-7 ${index % 2 === 1 ? "md:order-1 md:col-start-1 md:col-end-7" : ""}`}>
                  <p className="text-[10px] uppercase tracking-[0.18em] text-copper">
                    {String(index + 1).padStart(2, "0")} · {member.location}
                  </p>
                  <h2 className="mt-3 font-display text-4xl text-ink md:text-5xl">
                    {member.name}
                    <span className="ml-3 align-middle font-sans text-[11px] uppercase tracking-[0.16em] text-copper">
                      {member.credential}
                    </span>
                  </h2>
                  <p className="mt-2 text-[10px] uppercase tracking-[0.16em] text-muted">
                    {member.role}
                  </p>

                  <div className="prose-luxe mt-6">
                    {member.bio.map((paragraph) => (
                      <p key={paragraph.slice(0, 40)}>{paragraph}</p>
                    ))}
                  </div>

                  <div className="mt-7 border-t border-line pt-5">
                    <p className="text-[10px] uppercase tracking-[0.18em] text-muted">
                      Training &amp; credentials
                    </p>
                    <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                      {member.facts.map((fact) => (
                        <li key={fact} className="text-xs leading-5 text-espresso">
                          {fact}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <p className="mt-5 flex items-start gap-2 text-[10px] leading-5 text-muted">
                    <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-copper" aria-hidden="true" />
                    {member.note}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-3">
                    <ButtonLink href="/book-now" variant="outline">
                      Book with the team
                    </ButtonLink>
                    <ButtonLink href="/results" variant="ghost" className="!border-line !text-espresso hover:!bg-espresso hover:!text-ivory">
                      See results
                    </ButtonLink>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="container-luxe mt-14">
          <p className="max-w-3xl border-t border-line pt-6 text-[11px] leading-6 text-muted">
            Biographies and credentials are reproduced from Phoenix Medspa&apos;s
            published practitioner information. This redesign does not verify
            current licensure, insurance or scope of practice. Patients should
            confirm these details directly with the clinic before treatment.
          </p>
        </div>
      </section>

      <BookingCta
        eyebrow="Choose your injector"
        title="Book with the person, not just the practice."
        copy="Tell us your preferred injector and location when you book. Availability varies; the booking system shows current options."
      />
    </>
  );
}
