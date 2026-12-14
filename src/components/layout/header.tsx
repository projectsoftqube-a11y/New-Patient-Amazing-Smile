import { Phone } from "lucide-react";
import { HeaderRating } from "@/components/landing/rating";
import { practice } from "@/config/site";
import { Logo } from "./logo";

/**
 * Landing-page header: logo, the Google rating (phones only; the hero shows it on larger
 * screens) and a pulsing call button. No menu, so ad visitors have one path (book or call)
 * and nowhere to wander off to. Sticky (client request, 11 Dec), so the call button
 * is always one tap away; globals.css offsets anchor jumps by its height. The pulse stops for reduced motion.
 */
export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-canvas">
      <div className="container-site flex h-header items-center justify-between gap-3 max-bp768:h-16 max-bp481:gap-2">
        <Logo priority className="h-12 max-bp768:h-10 max-bp576:h-9 max-bp390:h-8 max-bp375:h-7" />
        <div className="flex items-center gap-2.5 max-bp481:gap-2">
          <HeaderRating className="hidden max-bp768:inline-flex max-bp390:px-2.5" />
          <a
            href={practice.links.call}
            data-track="call_click"
            data-track-place="header"
            aria-label={`Call ${practice.phone.display}`}
            className="pulse-ring inline-flex min-h-11 items-center gap-2 rounded-btn bg-primary px-5 font-semibold text-on-primary transition-colors hover:bg-primary-hover max-bp481:size-11 max-bp481:justify-center max-bp481:px-0 max-bp481:[--pulse-x:1.5] max-bp481:[--pulse-y:1.5] [&_svg]:size-4.5"
          >
            <Phone aria-hidden />
            <span className="max-bp576:hidden">{practice.phone.display}</span>
            <span className="hidden max-bp576:inline max-bp481:hidden">Call</span>
          </a>
        </div>
      </div>
    </header>
  );
}
