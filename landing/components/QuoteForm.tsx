"use client";

import { useState, type FormEvent } from "react";
import { ArrowRightIcon, CheckIcon, PhoneIcon } from "./Icons";
import { site } from "@/lib/site";

type Status = "idle" | "submitting" | "success";

export function QuoteForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [project, setProject] = useState<string>("Windows");

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    // Simulated submit — connect to your CRM / Make / Zapier endpoint here.
    window.setTimeout(() => setStatus("success"), 900);
  }

  if (status === "success") {
    return (
      <div className="rounded-lg border border-white/10 bg-white p-8 text-ink-900 shadow-soft sm:p-10">
        <div className="grid h-12 w-12 place-items-center rounded-full bg-brand-100 text-brand-700">
          <CheckIcon className="h-6 w-6" />
        </div>
        <h3 className="mt-5 font-display text-2xl font-semibold">Request received.</h3>
        <p className="mt-2 text-ink-600">
          A specialist will call you within one business hour to schedule your free in-home estimate.
        </p>
        <a href={site.phoneHref} className="btn-dark mt-6 w-full">
          <PhoneIcon className="h-4 w-4" />
          Or call now: {site.phone}
        </a>
      </div>
    );
  }

  return (
    <div
      id="quote"
      className="rounded-lg border border-white/10 bg-white p-6 text-ink-900 shadow-soft sm:p-8"
    >
      <div className="flex items-center justify-between">
        <span className="eyebrow">Free Estimate</span>
        <span className="text-xs font-medium text-ink-500">No obligation</span>
      </div>
      <h3 className="mt-3 font-display text-2xl font-semibold leading-tight sm:text-3xl">
        Get your custom quote in 60 seconds.
      </h3>
      <p className="mt-2 text-sm text-ink-600">
        Tell us about your project—we&apos;ll call you back today with honest pricing.
      </p>

      <form onSubmit={handleSubmit} className="mt-6 grid gap-3.5">
        <div className="grid grid-cols-2 gap-3">
          <Field label="First name" name="firstName" required placeholder="Sarah" />
          <Field label="Last name" name="lastName" required placeholder="Johnson" />
        </div>
        <Field label="Phone" name="phone" type="tel" required placeholder="(817) 555-0142" />
        <Field label="ZIP code" name="zip" required placeholder="76110" />

        <div>
          <label className="text-xs font-semibold uppercase tracking-wide text-ink-700">
            Project type
          </label>
          <div className="mt-2 grid grid-cols-3 gap-2">
            {(["Windows", "Doors", "Both"] as const).map((opt) => (
              <button
                key={opt}
                type="button"
                onClick={() => setProject(opt)}
                className={
                  "rounded-md border px-3 py-2.5 text-sm font-semibold transition " +
                  (project === opt
                    ? "border-brand-500 bg-brand-50 text-brand-700"
                    : "border-ink-200 bg-white text-ink-700 hover:border-ink-300")
                }
              >
                {opt}
              </button>
            ))}
            <input type="hidden" name="project" value={project} />
          </div>
        </div>

        <button
          type="submit"
          disabled={status === "submitting"}
          className="btn-primary mt-2 w-full text-base disabled:opacity-70"
        >
          {status === "submitting" ? "Sending…" : "Get my free quote"}
          <ArrowRightIcon className="h-5 w-5" />
        </button>

        <p className="text-center text-xs text-ink-500">
          By submitting, you agree to be contacted at the number provided. We&apos;ll never sell your info.
        </p>
      </form>
    </div>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
  placeholder,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
}) {
  return (
    <label className="block">
      <span className="text-xs font-semibold uppercase tracking-wide text-ink-700">
        {label}
      </span>
      <input
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        className="mt-1.5 block w-full rounded-lg border border-ink-200 bg-white px-3.5 py-3 text-sm text-ink-900 placeholder:text-ink-400 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-200"
      />
    </label>
  );
}
