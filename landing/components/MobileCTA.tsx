import { site } from "@/lib/site";
import { PhoneIcon } from "./Icons";

export function MobileCTA() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-ink-100 bg-white/95 p-3 backdrop-blur lg:hidden">
      <div className="flex gap-2">
        <a href={site.phoneHref} className="btn-primary flex-1 text-sm">
          <PhoneIcon className="h-4 w-4" />
          Call {site.phone}
        </a>
        <a href="#quote" className="btn-dark text-sm">
          Free quote
        </a>
      </div>
    </div>
  );
}
