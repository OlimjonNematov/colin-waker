import { site } from "@/lib/site";
import { QuoteForm } from "./QuoteForm";
import { CheckIcon, PhoneIcon, StarIcon } from "./Icons";

const highlights = [
  "Free in-home estimate",
  "Lifetime workmanship coverage",
  "ENERGY STAR options",
];

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-ink-950 text-white">
      <img
        src="/images/hero-front-porch.jpg"
        alt="Covered front porch with a black entry door and bright replacement windows."
        className="absolute inset-0 h-full w-full object-cover opacity-55"
        fetchPriority="high"
        data-parallax="28"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-ink-950 via-ink-950/88 to-ink-950/55" />
      <div className="absolute inset-0 bg-ink-950/20" />
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-brand-500/40 to-transparent" />

      <div className="container-x relative grid gap-10 py-16 sm:py-20 lg:grid-cols-12 lg:items-center lg:gap-12 lg:py-24">
        <div className="lg:col-span-6" data-reveal="left">
          <div className="flex items-center gap-3 text-sm">
            <div className="flex">
              {Array.from({ length: 5 }).map((_, i) => (
                <StarIcon key={i} className="h-4 w-4 text-brand-400" />
              ))}
            </div>
            <span className="text-ink-200">
              <span className="font-semibold text-white">{site.reviewAverage}</span> from {site.reviewCount}+ verified Texas homeowners
            </span>
          </div>

          <h1 className="mt-6 font-display text-5xl font-semibold leading-[1.05] sm:text-6xl lg:text-7xl">
            Texas-ready windows and doors, installed with quiet precision.
          </h1>

          <p className="mt-6 max-w-xl text-lg text-ink-100">
            Energy-efficient replacement windows, custom entry doors, and patio systems engineered for triple-digit summers and backed by a {site.warranty.toLowerCase()}.
          </p>

          <ul className="mt-7 flex flex-wrap gap-2.5 text-sm text-ink-100">
            {highlights.map((item) => (
              <li key={item} className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-2 backdrop-blur">
                <CheckIcon className="h-4 w-4 flex-none text-brand-400" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a href={site.phoneHref} className="btn-primary text-base">
              <PhoneIcon className="h-5 w-5" />
              Call {site.phone}
            </a>
            <a href="#quote" className="btn-ghost text-base">
              Get my free estimate
            </a>
          </div>
        </div>

        <div className="lg:col-span-5 lg:col-start-8" data-reveal="right">
          <QuoteForm />
        </div>
      </div>
    </section>
  );
}
