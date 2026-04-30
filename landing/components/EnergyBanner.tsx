import { LeafIcon, PhoneIcon } from "./Icons";
import { site } from "@/lib/site";

export function EnergyBanner() {
  return (
    <section className="bg-brand-50 py-16 text-ink-950 sm:py-20">
      <div className="container-x grid items-center gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7" data-reveal="left">
          <div className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.18em]">
            <LeafIcon className="h-5 w-5" />
            Limited-time offer
          </div>
          <h3 className="mt-3 font-display text-3xl font-semibold leading-tight sm:text-4xl">
            Save up to <span className="underline decoration-ink-950/30">$2,000</span> on a whole-home window package.
          </h3>
          <p className="mt-3 max-w-2xl text-ink-950/75">
            Add 0% financing for qualified buyers and a consultant who can show you exactly where Low-E glass pays off.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a href={site.phoneHref} className="btn-dark w-full sm:w-auto">
              <PhoneIcon className="h-5 w-5" />
              Claim savings: {site.phone}
            </a>
            <p className="text-sm text-ink-700">
              Estimate must be scheduled this month. Ask your consultant for full details.
            </p>
          </div>
        </div>

        <div className="lg:col-span-5" data-reveal="right">
          <div className="image-frame h-72 border border-brand-200 bg-white shadow-card sm:h-96">
            <img
              src="/images/energy-window.jpg"
              alt="Energy-efficient window glass with bright daylight outside."
              className="h-full w-full object-cover"
              loading="lazy"
              decoding="async"
              data-parallax="18"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
