import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { MobileBookingBar } from "@/components/mobile-booking-bar";
import { site } from "@/lib/site";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

const indexable = process.env.NEXT_PUBLIC_SITE_INDEXABLE === "true";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Phoenix Medspa | Physician-Led Injectables, Fillers & Skin Care",
    template: "%s | Phoenix Medspa",
  },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.name }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: site.name,
    title: "Phoenix Medspa | Refined results. Never overdone.",
    description: site.description,
    images: [
      {
        url: "/images/treatment-injector.jpg",
        width: 1381,
        height: 1700,
        alt: "An injector treating a patient at Phoenix Medspa",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Phoenix Medspa | Refined results. Never overdone.",
    description: site.description,
    images: ["/images/treatment-injector.jpg"],
  },
  robots: indexable
    ? { index: true, follow: true }
    : { index: false, follow: false, nocache: true },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  themeColor: "#fcfaf6",
  colorScheme: "light",
};

const clinicSchema = {
  "@context": "https://schema.org",
  "@type": "MedicalClinic",
  "@id": `${site.url}/#clinic`,
  name: site.name,
  url: site.url,
  telephone: site.phoneDisplay,
  email: site.email,
  description: site.description,
  image: `${site.url}/images/treatment-injector.jpg`,
  priceRange: "$$",
  medicalSpecialty: "Aesthetic Medicine",
  sameAs: [site.instagram],
  address: {
    "@type": "PostalAddress",
    streetAddress: "3115 E Indian School Rd, Suite 51",
    addressLocality: "Phoenix",
    addressRegion: "AZ",
    postalCode: "85016",
    addressCountry: "US",
  },
  location: site.locations.map((location) => ({
    "@type": "Place",
    name: `Phoenix Medspa — ${location.name}`,
    telephone: site.phoneDisplay,
    address: {
      "@type": "PostalAddress",
      streetAddress: location.street,
      addressLocality: location.city,
      addressRegion: location.state,
      postalCode: location.zip,
      addressCountry: "US",
    },
  })),
  employee: [
    {
      "@type": "Physician",
      name: "Dr. Paul Dillaway, DO",
      medicalSpecialty: "Aesthetic Medicine",
    },
    { "@type": "Person", name: "Refel Seleem, RN" },
    { "@type": "Person", name: "Kelsey Jueth, RN" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-US" className={`${cormorant.variable} ${dmSans.variable}`}>
      <body>
        <a
          href="#main-content"
          className="sr-only z-[100] bg-espresso px-5 py-3 text-[11px] uppercase tracking-[0.18em] text-ivory focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main-content">{children}</main>
        <SiteFooter />
        <MobileBookingBar />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(clinicSchema) }}
        />
      </body>
    </html>
  );
}
