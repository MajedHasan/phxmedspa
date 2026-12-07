import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { mainNav } from "@/lib/site";

export default function NotFound() {
  const treatmentLinks = mainNav.find((item) => item.label === "Treatments")?.children ?? [];

  return (
    <section className="bg-porcelain py-20 md:py-32">
      <div className="container-luxe grid gap-12 md:grid-cols-12">
        <div className="md:col-span-7">
          <p className="eyebrow mb-5">404 · Page not found</p>
          <h1 className="display-xl text-ink">
            This page has{" "}
            <em className="font-light italic text-copper">moved on</em>.
          </h1>
          <p className="body-lg mt-7 max-w-lg text-muted">
            The address may be old, mistyped or retired. Use the links below to
            find the treatment, results or contact information you were looking
            for.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link
              href="/"
              className="inline-flex min-h-13 items-center gap-3 bg-espresso px-6 text-[10px] uppercase tracking-[0.18em] text-ivory transition-colors hover:bg-copper"
            >
              Return home
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/treatments"
              className="inline-flex min-h-13 items-center border border-espresso/25 px-6 text-[10px] uppercase tracking-[0.18em] text-espresso transition-colors hover:border-espresso"
            >
              Treatment menu
            </Link>
          </div>
        </div>

        <div className="md:col-span-4 md:col-start-9">
          <p className="mb-4 text-[10px] uppercase tracking-[0.18em] text-muted">
            Commonly visited
          </p>
          <ul className="divide-y divide-line border-y border-line">
            {[
              { label: "Book an appointment", href: "/book-now" },
              ...treatmentLinks.slice(0, 4).map((item) => ({
                label: item.label,
                href: item.href,
              })),
              { label: "Before & after", href: "/results" },
              { label: "Contact", href: "/contact" },
            ].map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="group flex items-center justify-between gap-4 py-4 text-sm text-espresso hover:text-copper"
                >
                  {item.label}
                  <ArrowUpRight
                    className="h-4 w-4 text-clay transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-copper"
                    aria-hidden="true"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
