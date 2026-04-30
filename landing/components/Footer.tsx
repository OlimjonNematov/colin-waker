import { site } from "@/lib/site";
import { ClockIcon, MailIcon, MapPinIcon, PhoneIcon } from "./Icons";

export function Footer() {
  return (
    <footer className="bg-ink-950 text-ink-200">
      <div className="container-x grid gap-10 py-16 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="flex items-center gap-2 text-white">
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-gradient-to-br from-brand-400 to-brand-600 text-ink-950">
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="4" y="3" width="16" height="18" rx="1" />
                <path d="M12 3v18M4 12h16" />
              </svg>
            </span>
            <span className="font-display text-lg font-semibold">
              Colin&apos;s <span className="text-brand-400">Fenestration</span>
            </span>
          </div>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-ink-300">
            North Texas&apos;s trusted source for premium replacement windows, custom doors, and energy-saving glass. Family owned and operated since 2003.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wide text-white">Contact</h4>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a href={site.phoneHref} className="flex items-center gap-2 hover:text-white">
                  <PhoneIcon className="h-4 w-4 text-brand-400" />
                  {site.phone}
                </a>
              </li>
              <li>
                <a href={site.emailHref} className="flex items-center gap-2 hover:text-white">
                  <MailIcon className="h-4 w-4 text-brand-400" />
                  {site.email}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <MapPinIcon className="h-4 w-4 text-brand-400" />
                {site.cityState}
              </li>
              <li className="flex items-center gap-2">
                <ClockIcon className="h-4 w-4 text-brand-400" />
                {site.hours}
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wide text-white">Services</h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li><a href="#services" className="hover:text-white">Replacement windows</a></li>
              <li><a href="#services" className="hover:text-white">Entry & patio doors</a></li>
              <li><a href="#services" className="hover:text-white">Energy-efficient glass</a></li>
              <li><a href="#services" className="hover:text-white">Storm & impact windows</a></li>
              <li><a href="#services" className="hover:text-white">Commercial glazing</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wide text-white">Company</h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li><a href="#why" className="hover:text-white">Why choose us</a></li>
              <li><a href="#process" className="hover:text-white">Our process</a></li>
              <li><a href="#reviews" className="hover:text-white">Reviews</a></li>
              <li><a href="#faq" className="hover:text-white">FAQ</a></li>
              <li><a href="#quote" className="hover:text-white">Free estimate</a></li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x flex flex-col items-start justify-between gap-3 py-6 text-xs text-ink-400 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Colin&apos;s Fenestration. Licensed, bonded & insured in Texas.</p>
          <p>Lifetime workmanship warranty • A+ BBB rating • ENERGY STAR® partner</p>
        </div>
      </div>
    </footer>
  );
}
