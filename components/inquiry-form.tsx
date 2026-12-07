"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle2, Loader2, AlertCircle } from "lucide-react";
import { treatmentOptions } from "@/lib/treatments";

type Status = "idle" | "submitting" | "success" | "error";

const inputClass =
  "min-h-12 w-full border border-line bg-porcelain px-4 text-sm text-ink placeholder:text-muted/60 focus:border-copper focus:outline-none";

const labelClass = "mb-2 block text-[10px] font-medium uppercase tracking-[0.16em] text-espresso";

export function InquiryForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    setStatus("submitting");
    setError(null);

    try {
      const response = await fetch("/__forms.html", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(data as unknown as Record<string, string>).toString(),
      });

      if (!response.ok) throw new Error(`Submission failed (${response.status})`);
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
      setError(
        "The form could not be sent. Please call or text (480) 326-7477 instead — we do not want your enquiry to go unanswered.",
      );
    }
  }

  if (status === "success") {
    return (
      <div
        className="border border-line bg-ivory p-8 md:p-10"
        role="status"
        aria-live="polite"
      >
        <CheckCircle2 className="h-8 w-8 text-copper" aria-hidden="true" />
        <h3 className="mt-5 font-display text-3xl text-ink">Thank you — it has been sent.</h3>
        <p className="mt-3 max-w-md text-sm leading-7 text-muted">
          We will review your note and reply using the contact details you
          provided. Enquiries are answered during clinic hours; this form is not
          for urgent medical concerns.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-6 text-[10px] uppercase tracking-[0.18em] text-copper underline decoration-line underline-offset-4 hover:text-espresso"
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <form
      name="inquiry"
      method="POST"
      data-netlify="true"
      netlify-honeypot="company"
      onSubmit={handleSubmit}
      className="border border-line bg-ivory p-6 md:p-8"
    >
      <input type="hidden" name="form-name" value="inquiry" />
      <p className="hidden">
        <label>
          Do not fill this out if you are human: <input name="company" />
        </label>
      </p>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="sm:col-span-1">
          <label htmlFor="inquiry-name" className={labelClass}>
            Name <span className="text-copper">*</span>
          </label>
          <input
            id="inquiry-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            className={inputClass}
            placeholder="Your full name"
          />
        </div>
        <div className="sm:col-span-1">
          <label htmlFor="inquiry-email" className={labelClass}>
            Email <span className="text-copper">*</span>
          </label>
          <input
            id="inquiry-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            className={inputClass}
            placeholder="you@example.com"
          />
        </div>
        <div className="sm:col-span-1">
          <label htmlFor="inquiry-phone" className={labelClass}>
            Phone <span className="text-muted normal-case tracking-normal">(optional)</span>
          </label>
          <input
            id="inquiry-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            className={inputClass}
            placeholder="(480) 000-0000"
          />
        </div>
        <div className="sm:col-span-1">
          <label htmlFor="inquiry-location" className={labelClass}>
            Preferred location
          </label>
          <select id="inquiry-location" name="location" className={inputClass} defaultValue="">
            <option value="">No preference</option>
            <option value="Phoenix">Phoenix</option>
            <option value="Mesa">Mesa</option>
            <option value="Miami">Miami enquiry</option>
          </select>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="inquiry-treatment" className={labelClass}>
            What are you considering?
          </label>
          <select id="inquiry-treatment" name="treatment" className={inputClass} defaultValue="">
            <option value="">Not sure — seeking advice</option>
            {treatmentOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
            <option value="Something else">Something else</option>
          </select>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="inquiry-message" className={labelClass}>
            Your question <span className="text-copper">*</span>
          </label>
          <textarea
            id="inquiry-message"
            name="message"
            required
            rows={5}
            className="w-full border border-line bg-porcelain px-4 py-3 text-sm text-ink placeholder:text-muted/60 focus:border-copper focus:outline-none"
            placeholder="What would you like to change, and what would you like to understand before booking?"
          />
        </div>
        <div className="sm:col-span-2">
          <label className="flex cursor-pointer items-start gap-3 text-[11px] leading-5 text-muted">
            <input
              type="checkbox"
              name="consent"
              value="Yes"
              required
              className="mt-0.5 h-4 w-4 shrink-0 accent-[#a9623b]"
            />
            <span>
              I agree to be contacted about this enquiry. I understand this form
              is not for urgent medical concerns and does not create a
              practitioner-patient relationship.
            </span>
          </label>
        </div>
      </div>

      {status === "error" && (
        <p
          role="alert"
          className="mt-5 flex items-start gap-2 border border-copper/30 bg-porcelain p-3 text-xs leading-5 text-copper-deep"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          {error}
        </p>
      )}

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="inline-flex min-h-12 items-center justify-between gap-8 bg-espresso px-6 text-[10px] font-medium uppercase tracking-[0.18em] text-ivory transition-colors hover:bg-copper disabled:cursor-not-allowed disabled:opacity-60"
        >
          {status === "submitting" ? (
            <>
              Sending
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            </>
          ) : (
            <>
              Send enquiry
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </>
          )}
        </button>
        <p className="text-[10px] leading-5 text-muted">
          Prefer to talk? Call or text{" "}
          <a
            href="tel:+14803267477"
            className="text-espresso underline decoration-line underline-offset-4 hover:text-copper"
          >
            (480) 326-7477
          </a>
          .
        </p>
      </div>

      <p className="mt-5 border-t border-line pt-4 text-[10px] leading-5 text-muted">
        This is a redesign concept. Form delivery uses Netlify Forms and only
        works once the site is deployed and the form is registered. Do not submit
        private medical information through this form.
      </p>
    </form>
  );
}
