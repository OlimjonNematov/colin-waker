import { QuoteIcon, StarIcon } from "./Icons";
import { site } from "@/lib/site";

const reviews = [
  {
    quote:
      "After years of leaky single-pane windows, our 1970s ranch finally feels modern. The crew was punctual, professional, and the difference in our August AC bill was nearly $100.",
    name: "Jennifer R.",
    location: "Fort Worth, TX",
    project: "12 windows + sliding patio door",
  },
  {
    quote:
      "We got three quotes. Colin&apos;s wasn&apos;t the cheapest—but they were the only ones who actually measured every opening and explained the glass options. Worth every penny.",
    name: "David & Ana M.",
    location: "Arlington, TX",
    project: "Whole-home window replacement",
  },
  {
    quote:
      "Our new front door is a showstopper. Neighbors keep asking who installed it. Project was done in a day and they cleaned up better than my own kids.",
    name: "Karen W.",
    location: "Burleson, TX",
    project: "Custom fiberglass entry door",
  },
];

export function Testimonials() {
  return (
    <section id="reviews" className="bg-white py-20 sm:py-28">
      <div className="container-x">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-xl" data-reveal="left">
            <span className="eyebrow">What homeowners say</span>
            <h2 className="section-title mt-3">{site.reviewCount}+ five-star reviews and counting.</h2>
          </div>
          <div className="flex items-center gap-3 rounded-full border border-ink-100 bg-ink-50 px-5 py-2.5" data-reveal="right">
            <div className="flex">
              {Array.from({ length: 5 }).map((_, i) => (
                <StarIcon key={i} className="h-4 w-4 text-brand-500" />
              ))}
            </div>
            <span className="text-sm font-semibold text-ink-800">
              {site.reviewAverage} average • Google + BBB
            </span>
          </div>
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {reviews.map((r) => (
            <figure key={r.name} className="card relative" data-reveal="scale">
              <QuoteIcon className="absolute right-6 top-6 h-8 w-8 text-brand-100" />
              <div className="flex">
                {Array.from({ length: 5 }).map((_, i) => (
                  <StarIcon key={i} className="h-4 w-4 text-brand-500" />
                ))}
              </div>
              <blockquote
                className="mt-4 text-[15px] leading-relaxed text-ink-700"
                dangerouslySetInnerHTML={{ __html: `&ldquo;${r.quote}&rdquo;` }}
              />
              <figcaption className="mt-5 border-t border-ink-100 pt-4">
                <div className="font-semibold text-ink-900">{r.name}</div>
                <div className="text-xs text-ink-500">{r.location} • {r.project}</div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
