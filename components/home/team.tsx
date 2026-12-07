import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

const team = [
  {
    name: "Dr. Paul Dillaway",
    credential: "DO",
    role: "Family Medicine Physician",
    image: "/team/dr-paul-dillaway.jpg",
    alt: "Portrait of Dr. Paul Dillaway, DO, of Phoenix Medspa",
    lines: [
      "Western University of Health Sciences, College of Osteopathic Medicine",
      "Residency at HonorHealth, completed 2017",
      "Certified in cosmetic injectables, National Laser Institute, 2014",
    ],
    note: "Sees patients in Phoenix and Miami.",
  },
  {
    name: "Refel Seleem",
    credential: "RN",
    role: "Registered Nurse Injector",
    image: "/team/refel-seleem.png",
    alt: "Portrait of Refel Seleem, RN, injector at Phoenix Medspa",
    lines: [
      "Bachelor of Nursing, University of New Mexico",
      "Travel nurse on a Progressive Care Unit from 2019",
      "Certified at the Institute of Aesthetics, Scottsdale, 2022",
    ],
    note: "Sees patients in Phoenix.",
  },
  {
    name: "Kelsey Jueth",
    credential: "RN",
    role: "Registered Nurse Injector",
    image: "/team/kelsey-jueth.jpg",
    alt: "Portrait of Kelsey Jueth, RN, injector at Phoenix Medspa",
    lines: [
      "Bachelor of Nursing, North Dakota State University",
      "Four years in hospital-based medical care",
      "Certified at the Institute of Aesthetics, Scottsdale, 2022",
    ],
    note: "Sees patients in Mesa.",
  },
];

export function HomeTeam() {
  return (
    <section className="bg-porcelain py-20 md:py-28">
      <div className="container-luxe">
        <SectionHeading
          eyebrow="The people treating you"
          title={
            <>
              Credentials matter.{" "}
              <em className="font-light italic text-copper">So does chemistry.</em>
            </>
          }
          intro="A physician and two registered nurse injectors. You will know who is treating you, what they are qualified to do, and when a different practitioner or approach may suit you better."
          link={{ label: "Meet the team", href: "/team" }}
        />

        <div className="mt-12 grid gap-10 md:mt-16 md:grid-cols-3 md:gap-6">
          {team.map((member, index) => (
            <Reveal key={member.name} delay={index * 0.08} className="group">
              <div className="relative aspect-[4/5] overflow-hidden bg-sand">
                <Image
                  src={member.image}
                  alt={member.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover object-top transition-transform duration-[900ms] group-hover:scale-[1.03]"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-espresso/85 via-espresso/30 to-transparent p-5 pt-16">
                  <p className="font-display text-2xl text-ivory">
                    {member.name}
                    <span className="ml-1.5 align-middle font-sans text-[9px] uppercase tracking-[0.16em] text-gold">
                      {member.credential}
                    </span>
                  </p>
                  <p className="mt-1 text-[10px] uppercase tracking-[0.16em] text-ivory/65">
                    {member.role}
                  </p>
                </div>
              </div>
              <ul className="mt-5 space-y-2 border-t border-line pt-4">
                {member.lines.map((line) => (
                  <li key={line} className="flex gap-2.5 text-xs leading-5 text-muted">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-copper" aria-hidden="true" />
                    {line}
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-[10px] uppercase tracking-[0.14em] text-copper">
                {member.note}
              </p>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-10 flex flex-col justify-between gap-4 border-t border-line pt-6 sm:flex-row sm:items-center">
          <p className="max-w-xl text-[11px] leading-5 text-muted">
            Credentials and roles are reproduced from Phoenix Medspa&apos;s published
            practitioner biographies. Current licensure and scope of practice
            should be confirmed directly with the clinic.
          </p>
          <Link
            href="/book-now"
            className="group inline-flex shrink-0 items-center gap-3 text-[10px] uppercase tracking-[0.18em] text-espresso hover:text-copper"
          >
            <span className="link-underline">Choose a location and book</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
