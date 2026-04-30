import { CheckIcon, ShieldIcon, ClockIcon, StarIcon } from "./Icons";
import { site } from "@/lib/site";

const reasons = [
  {
    icon: ShieldIcon,
    title: "Lifetime Limited Warranty",
    body: "Installation is covered for as long as you own the home. If something is off, we make it right.",
  },
  {
    icon: StarIcon,
    title: "Master Craftsmen Only",
    body: "Every install is performed by our W-2 crews, averaging 12+ years on the tools.",
  },
  {
    icon: ClockIcon,
    title: "On-Time, Every Time",
    body: "Most replacements finish in a single day, with rooms protected and cleaned before we leave.",
  },
  {
    icon: CheckIcon,
    title: "Honest, Up-Front Pricing",
    body: "Itemized written quotes, no high-pressure sales, and no last-minute add-ons.",
  },
];

export function WhyUs() {
  return (
    <section id="why" className="relative overflow-hidden bg-ink-950 py-20 text-white sm:py-28">
      <div className="absolute inset-0 hero-glow opacity-40" />
      <div className="container-x relative">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5" data-reveal="left">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-400">
              Why Colin&apos;s
            </span>
            <h2 className="mt-3 font-display text-4xl leading-tight sm:text-5xl">
              A clean jobsite, a clear quote, and work that holds up.
            </h2>
            <p className="mt-5 text-lg text-ink-100">
              For {site.yearsInBusiness} years we&apos;ve installed windows and doors across the Metroplex without cutting corners, hiding fees, or rushing through finish details.
            </p>

            <div className="image-frame mt-8 h-72 border border-white/10 bg-white/5 sm:h-96">
              <img
                src="/images/service-door.jpg"
                alt="Close view of a modern glass entry door ready for installation."
                className="h-full w-full object-cover"
                loading="lazy"
                decoding="async"
                data-parallax="22"
              />
            </div>
          </div>

          <div className="lg:col-span-6 lg:col-start-7" data-reveal="right">
            <div className="divide-y divide-white/10 border-y border-white/10">
              {reasons.map((r) => (
                <div key={r.title} className="flex gap-4 py-5">
                  <div className="grid h-11 w-11 flex-none place-items-center rounded-lg bg-brand-500/15 text-brand-400">
                    <r.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-semibold">{r.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink-200">{r.body}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 border-l-2 border-brand-400 pl-5">
              <div className="flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <StarIcon key={i} className="h-5 w-5 text-brand-400" />
                ))}
                <span className="ml-2 text-sm font-semibold">{site.reviewAverage} / 5</span>
              </div>
              <p className="mt-2 text-sm text-ink-100">
                &ldquo;Best contractor experience we&apos;ve ever had. Showed up on time, finished in a day, and our energy bill dropped $80 the first month.&rdquo;
              </p>
              <p className="mt-2 text-xs text-ink-300">— Marcus & Dana T., Mansfield</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
