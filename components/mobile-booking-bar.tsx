"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CalendarDays, Phone } from "lucide-react";
import { site } from "@/lib/site";

export function MobileBookingBar() {
  const pathname = usePathname();

  if (pathname === "/book-now") return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-ivory/10 bg-espresso/97 pb-[env(safe-area-inset-bottom)] backdrop-blur-md md:hidden">
      <div className="grid grid-cols-2 gap-2 px-3 py-2.5">
        <Link
          href="/book-now"
          className="flex min-h-12 items-center justify-center gap-2 bg-ivory text-[10px] font-medium uppercase tracking-[0.18em] text-espresso"
        >
          <CalendarDays className="h-4 w-4" aria-hidden="true" />
          Book now
        </Link>
        <a
          href={site.phoneHref}
          className="flex min-h-12 items-center justify-center gap-2 border border-ivory/25 text-[10px] font-medium uppercase tracking-[0.18em] text-ivory"
        >
          <Phone className="h-4 w-4" aria-hidden="true" />
          Call or text
        </a>
      </div>
    </div>
  );
}
