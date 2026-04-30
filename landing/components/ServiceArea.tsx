import { MapPinIcon } from "./Icons";

const cities = [
  "Fort Worth",
  "Arlington",
  "Mansfield",
  "Burleson",
  "Keller",
  "Southlake",
  "Weatherford",
  "Granbury",
];

export function ServiceArea() {
  return (
    <section className="bg-ink-50 py-20 sm:py-24">
      <div className="container-x grid gap-12 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-5" data-reveal="left">
          <span className="eyebrow">Service Area</span>
          <h2 className="section-title mt-3">Proudly serving North Texas.</h2>
          <p className="mt-4 text-base leading-relaxed text-ink-600 sm:text-lg">
            Locally owned and operated from Fort Worth, with free estimates throughout the Metroplex.
          </p>

          <div className="mt-6 flex items-start gap-3 rounded-lg border border-ink-100 bg-white p-5">
            <MapPinIcon className="mt-0.5 h-5 w-5 flex-none text-brand-600" />
            <div>
              <div className="font-semibold text-ink-900">Headquartered in Fort Worth, TX</div>
              <div className="text-sm text-ink-600">
                Free estimates throughout the Metroplex—usually scheduled within 48 hours.
              </div>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-2">
            {cities.map((c) => (
              <div
                key={c}
                className="flex items-center gap-2 rounded-md border border-ink-100 bg-white px-3 py-2.5 text-sm text-ink-800 transition hover:border-brand-300"
                data-reveal
              >
                <span className="h-1.5 w-1.5 rounded-full bg-brand-500" />
                {c}
              </div>
            ))}
          </div>
          <p className="mt-4 text-sm text-ink-500">
            Also serving nearby communities. <a href="#quote" className="font-semibold text-brand-700 hover:underline">Ask us</a> if your city is not listed.
          </p>
        </div>

        <div className="lg:col-span-6 lg:col-start-7" data-reveal="right">
          <div className="image-frame relative h-80 border border-ink-100 bg-white shadow-card sm:h-[32rem]">
            <img
              src="/images/service-area-fort-worth.jpg"
              alt="Downtown Fort Worth skyline under a cloudy Texas sky."
              className="h-full w-full object-cover"
              loading="lazy"
              decoding="async"
              data-parallax="24"
            />
            <div className="absolute bottom-4 left-4 rounded-lg bg-white/90 px-4 py-3 text-sm font-semibold text-ink-900 shadow-card backdrop-blur">
              Fort Worth based. Metroplex wide.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
