"use client";

import { useState } from "react";
import { PlusIcon } from "./Icons";

const faqs = [
  {
    q: "How much do replacement windows cost?",
    a: "Window pricing depends on size, material, and glass package. Most North Texas homeowners invest between $650 and $1,400 per window installed. We provide an itemized written quote on every estimate—no surprises.",
  },
  {
    q: "How long does installation take?",
    a: "Most whole-home window replacements are completed in a single day. Larger custom projects may take two. We always confirm your timeline up front and clean every workspace before we leave.",
  },
  {
    q: "Will new windows really lower my energy bill?",
    a: "Yes. Our customers report an average reduction of 25–30% on their cooling costs after upgrading to ENERGY STAR® windows with Low-E glass and argon fills—especially valuable in Texas summers.",
  },
  {
    q: "Do you offer financing?",
    a: "We do. Qualified homeowners can take advantage of 0% interest plans, low-monthly-payment options, and senior/military discounts. Ask your consultant about current promotions.",
  },
  {
    q: "Are your installers employees or subcontractors?",
    a: "Every installer on a Colin's Fenestration jobsite is a W-2 employee with full insurance and background checks. We don't subcontract installation—it's how we keep quality consistent.",
  },
  {
    q: "What warranty do you offer?",
    a: "All products carry the manufacturer's lifetime warranty, and we back our installation with a lifetime limited workmanship warranty for as long as you own the home.",
  },
];

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-white py-20 sm:py-28">
      <div className="container-x grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4" data-reveal="left">
          <span className="eyebrow">Questions, answered</span>
          <h2 className="section-title mt-3">Real answers from real homeowners.</h2>
          <p className="mt-4 text-ink-600">
            Don&apos;t see your question? Call us — we love nerdy window questions.
          </p>
        </div>

        <div className="lg:col-span-8" data-reveal="right">
          <div className="divide-y divide-ink-100 border-y border-ink-100">
            {faqs.map((f, i) => {
              const isOpen = open === i;
              return (
                <div key={f.q}>
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-6 py-5 text-left"
                    aria-expanded={isOpen}
                  >
                    <span className="font-display text-lg font-semibold text-ink-900 sm:text-xl">
                      {f.q}
                    </span>
                    <span
                      className={
                        "grid h-9 w-9 flex-none place-items-center rounded-full border border-ink-200 text-ink-700 transition " +
                        (isOpen ? "rotate-45 bg-brand-500 text-ink-950 border-brand-500" : "")
                      }
                    >
                      <PlusIcon className="h-4 w-4" />
                    </span>
                  </button>
                  <div
                    className={
                      "grid overflow-hidden transition-all duration-300 " +
                      (isOpen ? "grid-rows-[1fr] pb-5" : "grid-rows-[0fr]")
                    }
                  >
                    <div className="min-h-0">
                      <p className="max-w-2xl text-ink-600">{f.a}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
