import { site } from "@/lib/site";
import { ArrowRightIcon, PhoneIcon } from "./Icons";

export function CTASection() {
  return (
    <section className="relative overflow-hidden bg-ink-950 py-20 text-white sm:py-28">
      <img
        src="/images/hero-front-porch.jpg"
        alt="Welcoming front porch with new windows and entry door."
        className="absolute inset-0 h-full w-full object-cover opacity-35"
        loading="lazy"
        decoding="async"
        data-parallax="18"
      />
      <div className="absolute inset-0 bg-ink-950/78" />
      <div className="container-x relative">
        <div className="mx-auto max-w-3xl text-center" data-reveal="scale">
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-400">
            Ready when you are
          </span>
          <h2 className="mt-4 font-display text-4xl leading-tight sm:text-6xl">
            Your <span className="italic text-brand-400">free</span> in-home estimate is one call away.
          </h2>
          <p className="mt-5 text-lg text-ink-100">
            We&apos;ll show up on time, listen carefully, and give you an honest, written quote—no high-pressure sales, ever.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a href={site.phoneHref} className="btn-primary text-base">
              <PhoneIcon className="h-5 w-5" />
              Call {site.phone}
            </a>
            <a href="#quote" className="btn-ghost text-base">
              Or request a quote online
              <ArrowRightIcon className="h-5 w-5" />
            </a>
          </div>

          <p className="mt-6 text-sm text-ink-300">
            {site.hours} • {site.serviceAreaSummary}
          </p>
        </div>
      </div>
    </section>
  );
}
