export const site = {
  name: "Phoenix Medspa",
  legalName: "Phoenix Medspa",
  tagline: "Physician-led aesthetic care in Phoenix & Mesa",
  description:
    "Physician-led injectables, dermal fillers, PRP/PRF and skin treatments in Phoenix and Mesa, Arizona. Transparent pricing, natural-looking results.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://phxmedspa.com",
  phoneDisplay: "(480) 326-7477",
  phoneHref: "tel:+14803267477",
  textHref: "sms:+14803267477",
  email: "PhxMedspa@gmail.com",
  emailHref: "mailto:PhxMedspa@gmail.com",
  bookingUrl: "https://phxmedspa.com/book-now/",
  instagram: "https://www.instagram.com/phxmedspa/",
  foundedNote: "Injecting since 2014",
  rating: {
    value: "4.8",
    count: 41,
    source: "Google",
    asOf: "November 2026",
  },
  locations: [
    {
      id: "phoenix",
      name: "Phoenix",
      descriptor: "Salon Boutique · Arcadia",
      street: "3115 E Indian School Rd, Suite 51",
      city: "Phoenix",
      state: "AZ",
      zip: "85016",
      mapsUrl:
        "https://www.google.com/maps/search/?api=1&query=3115+E+Indian+School+Rd+Suite+51+Phoenix+AZ+85016",
      bookingUrl: "https://phxmedspa.com/book-now/",
      practitioners: "Dr. Paul Dillaway, Refel Seleem RN",
    },
    {
      id: "mesa",
      name: "Mesa",
      descriptor: "Salon Boutique · Dobson",
      street: "1061 N Dobson Rd, #110, Suite 5",
      city: "Mesa",
      state: "AZ",
      zip: "85201",
      mapsUrl:
        "https://www.google.com/maps/search/?api=1&query=1061+N+Dobson+Rd+%23110+Mesa+AZ+85201",
      bookingUrl: "https://phxmedspa.com/book-now/",
      practitioners: "Kelsey Jueth, RN",
    },
  ],
} as const;

export type NavItem = {
  label: string;
  href: string;
  description?: string;
  children?: { label: string; href: string; description: string }[];
};

export const mainNav: NavItem[] = [
  {
    label: "Treatments",
    href: "/treatments",
    children: [
      {
        label: "Botox, Dysport & Daxxify",
        href: "/botox-and-dysport",
        description: "Soften expression lines and treat jaw clenching or sweating.",
      },
      {
        label: "Dermal Fillers",
        href: "/info-filler",
        description: "Lip, cheek, chin and jawline balance with HA fillers.",
      },
      {
        label: "PRP & PRF Microneedling",
        href: "/prp-micrneedling",
        description: "Collagen support for texture, scars and under-eye skin.",
      },
      {
        label: "PRP Hair Restoration",
        href: "/info-prp",
        description: "Regenerative support for thinning hair.",
      },
      {
        label: "PRF EZ Gel",
        href: "/prf-ez-gel",
        description: "Platelet-rich fibrin for under-eye hollowing.",
      },
      {
        label: "BioRePeel Chemical Peel",
        href: "/info-facials",
        description: "A medical-grade peel with minimal shedding.",
      },
      {
        label: "PDO & Mono Threads",
        href: "/pdo-threads",
        description: "A non-surgical option for lift and tightening.",
      },
      {
        label: "Kybella & Lipodissolve",
        href: "/kybella-lipodissolve",
        description: "Injectable contouring for stubborn fullness.",
      },
    ],
  },
  { label: "Results", href: "/results" },
  {
    label: "About",
    href: "/about",
    children: [
      {
        label: "Our story",
        href: "/about",
        description: "How care is planned, delivered and followed up.",
      },
      {
        label: "Our injectors",
        href: "/team",
        description: "Meet Dr. Dillaway, Refel and Kelsey.",
      },
      {
        label: "Locations",
        href: "/locations",
        description: "Phoenix and Mesa, inside Salon Boutique.",
      },
      {
        label: "Miami",
        href: "/miami",
        description: "Dr. Dillaway's Miami and Phoenix schedule.",
      },
    ],
  },
  { label: "Specials", href: "/specials" },
  { label: "Financing", href: "/financing" },
];

export const footerNav = {
  treatments: [
    { label: "Botox, Dysport & Daxxify", href: "/botox-and-dysport" },
    { label: "Dermal Fillers", href: "/info-filler" },
    { label: "PRP & PRF Microneedling", href: "/prp-micrneedling" },
    { label: "PRP Hair Restoration", href: "/info-prp" },
    { label: "PRF EZ Gel", href: "/prf-ez-gel" },
    { label: "BioRePeel", href: "/info-facials" },
    { label: "PDO & Mono Threads", href: "/pdo-threads" },
    { label: "Kybella & Lipodissolve", href: "/kybella-lipodissolve" },
  ],
  practice: [
    { label: "Our story", href: "/about" },
    { label: "Our injectors", href: "/team" },
    { label: "Before & after", href: "/results" },
    { label: "Specials", href: "/specials" },
    { label: "Financing", href: "/financing" },
    { label: "FAQ", href: "/faq" },
  ],
  visit: [
    { label: "Phoenix location", href: "/locations#phoenix" },
    { label: "Mesa location", href: "/locations#mesa" },
    { label: "Miami appointments", href: "/miami" },
    { label: "Contact", href: "/contact" },
    { label: "Book an appointment", href: "/book-now" },
    { label: "Privacy", href: "/privacy" },
  ],
};

export const treatmentCategories = [
  {
    label: "Skin & texture",
    treatments: ["prp-micrneedling", "info-facials", "prf-ez-gel"],
  },
  {
    label: "Expression & volume",
    treatments: ["botox-and-dysport", "info-filler"],
  },
  {
    label: "Hair & body",
    treatments: ["info-prp", "pdo-threads", "kybella-lipodissolve"],
  },
];
