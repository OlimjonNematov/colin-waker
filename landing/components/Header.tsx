import Link from "next/link";
import { site } from "@/lib/site";
import { PhoneIcon } from "./Icons";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-ink-950/80 backdrop-blur-md">
      <div className="container-x flex h-16 items-center justify-between">
        <Link href="#top" className="flex items-center gap-2 text-white">
          <Logo />
          <span className="font-display text-lg font-semibold">
            Colin&apos;s <span className="text-brand-400">Fenestration</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-8 text-sm font-medium text-ink-100 lg:flex">
          <a href="#services" className="hover:text-white">Services</a>
          <a href="#why" className="hover:text-white">Why Us</a>
          <a href="#process" className="hover:text-white">Process</a>
          <a href="#reviews" className="hover:text-white">Reviews</a>
          <a href="#faq" className="hover:text-white">FAQ</a>
        </nav>

        <a
          href={site.phoneHref}
          className="hidden items-center gap-2 rounded-full bg-brand-500 px-4 py-2 text-sm font-semibold text-ink-950 shadow-soft hover:bg-brand-400 sm:inline-flex"
        >
          <PhoneIcon className="h-4 w-4" />
          {site.phone}
        </a>

        <a
          href={site.phoneHref}
          aria-label={`Call ${site.phone}`}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-brand-500 text-ink-950 sm:hidden"
        >
          <PhoneIcon className="h-5 w-5" />
        </a>
      </div>
    </header>
  );
}

function Logo() {
  return (
    <span className="grid h-9 w-9 place-items-center rounded-lg bg-gradient-to-br from-brand-400 to-brand-600 text-ink-950 shadow-soft">
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="4" y="3" width="16" height="18" rx="1" />
        <path d="M12 3v18M4 12h16" />
      </svg>
    </span>
  );
}
