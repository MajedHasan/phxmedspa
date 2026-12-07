"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Expand, X } from "lucide-react";
import type { ResultImage } from "@/lib/results";
import { resultDisclaimer } from "@/lib/results";

export function ResultGallery({
  images,
  showDisclaimer = true,
}: {
  images: ResultImage[];
  showDisclaimer?: boolean;
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  const close = useCallback(() => {
    setOpenIndex(null);
    triggerRef.current?.focus();
  }, []);

  const go = useCallback(
    (direction: 1 | -1) => {
      setOpenIndex((current) => {
        if (current === null) return null;
        return (current + direction + images.length) % images.length;
      });
    },
    [images.length],
  );

  useEffect(() => {
    if (openIndex === null) return;
    const original = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowRight") go(1);
      if (event.key === "ArrowLeft") go(-1);
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = original;
      document.removeEventListener("keydown", onKey);
    };
  }, [openIndex, close, go]);

  const active = openIndex === null ? null : images[openIndex];

  return (
    <div>
      <div className="columns-2 gap-3 md:columns-3 md:gap-5">
        {images.map((image, index) => (
          <figure key={image.src} className="mb-3 break-inside-avoid md:mb-5">
            <button
              type="button"
              className="group relative block w-full overflow-hidden bg-sand text-left"
              onClick={(event) => {
                triggerRef.current = event.currentTarget;
                setOpenIndex(index);
              }}
              aria-label={`View larger: ${image.alt}`}
            >
              <Image
                src={image.src}
                alt={image.alt}
                width={image.width}
                height={image.height}
                sizes="(max-width: 768px) 50vw, 33vw"
                className="h-auto w-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
              />
              <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center bg-porcelain/90 text-espresso opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
                <Expand className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </button>
            <figcaption className="mt-2 flex items-center justify-between gap-2 px-0.5 text-[9px] uppercase tracking-[0.14em] text-muted">
              <span>{image.category}</span>
              <span>Phoenix Medspa</span>
            </figcaption>
          </figure>
        ))}
      </div>

      {showDisclaimer && (
        <p className="mt-8 max-w-3xl text-[11px] leading-5 text-muted">{resultDisclaimer}</p>
      )}

      {active && (
        <div
          className="fixed inset-0 z-[80] flex flex-col bg-espresso/97 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Result image viewer"
          onClick={(event) => {
            if (event.target === event.currentTarget) close();
          }}
        >
          <div className="flex items-center justify-between px-4 py-4 text-ivory md:px-8">
            <p className="text-[10px] uppercase tracking-[0.18em] text-ivory/60">
              {active.category} · {String((openIndex ?? 0) + 1).padStart(2, "0")} /{" "}
              {String(images.length).padStart(2, "0")}
            </p>
            <button
              ref={closeRef}
              type="button"
              onClick={close}
              className="flex h-11 w-11 items-center justify-center border border-ivory/20 text-ivory transition-colors hover:bg-ivory hover:text-espresso"
              aria-label="Close image viewer"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <div className="relative flex flex-1 items-center justify-center px-4 pb-4 md:px-20">
            <button
              type="button"
              onClick={() => go(-1)}
              className="absolute left-2 z-10 flex h-11 w-11 items-center justify-center border border-ivory/20 bg-espresso/60 text-ivory transition-colors hover:bg-ivory hover:text-espresso md:left-6"
              aria-label="Previous image"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <Image
              src={active.src}
              alt={active.alt}
              width={active.width}
              height={active.height}
              sizes="90vw"
              className="max-h-[76vh] w-auto object-contain"
              priority
            />
            <button
              type="button"
              onClick={() => go(1)}
              className="absolute right-2 z-10 flex h-11 w-11 items-center justify-center border border-ivory/20 bg-espresso/60 text-ivory transition-colors hover:bg-ivory hover:text-espresso md:right-6"
              aria-label="Next image"
            >
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <p className="mx-auto max-w-3xl px-6 pb-6 text-center text-[10px] leading-5 text-ivory/45">
            {resultDisclaimer}
          </p>
        </div>
      )}
    </div>
  );
}
