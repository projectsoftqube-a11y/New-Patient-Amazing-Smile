"use client";

import { useEffect, useState } from "react";
import { Phone } from "lucide-react";
import { OFFER } from "@/config/offer";
import { practice } from "@/config/site";
import { cn } from "@/lib/utils";

/**
 * Sticky bottom action bar for phones and small tablets (≤767px): Call + Book.
 * - Appears once the hero is scrolled past (the hero has its own buttons).
 * - Hides while the booking form is on screen, and while any field has focus, so it never
 *   covers inputs or the keyboard in the Facebook/Instagram in-app browser.
 * - Sized in px with a safe-area inset, never in vh (the in-app toolbar breaks vh).
 * Only transform/opacity animate; reduced motion turns the slide off.
 */
export function StickyBar() {
  const [pastHero, setPastHero] = useState(false);
  const [formVisible, setFormVisible] = useState(false);
  const [typing, setTyping] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("hero-title")?.closest("section");
    const book = document.getElementById("book");
    const observers: IntersectionObserver[] = [];

    if (hero) {
      const io = new IntersectionObserver(([entry]) => setPastHero(!entry.isIntersecting), {
        rootMargin: "0px 0px -40% 0px",
      });
      io.observe(hero);
      observers.push(io);
    }
    if (book) {
      const io = new IntersectionObserver(([entry]) => setFormVisible(entry.isIntersecting), {
        rootMargin: "0px 0px -15% 0px",
      });
      io.observe(book);
      observers.push(io);
    }

    const isField = (el: EventTarget | null) =>
      el instanceof HTMLElement && el.matches("input:not([type=radio]), textarea, select");
    const onFocusIn = (e: FocusEvent) => isField(e.target) && setTyping(true);
    const onFocusOut = (e: FocusEvent) => isField(e.target) && setTyping(false);
    document.addEventListener("focusin", onFocusIn);
    document.addEventListener("focusout", onFocusOut);

    return () => {
      observers.forEach((io) => io.disconnect());
      document.removeEventListener("focusin", onFocusIn);
      document.removeEventListener("focusout", onFocusOut);
    };
  }, []);

  const show = pastHero && !formVisible && !typing;

  return (
    <div
      inert={!show}
      className={cn(
        "fixed inset-x-0 bottom-0 z-40 hidden border-t border-line bg-canvas px-[var(--spacing-gutter)] pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] shadow-[0_-12px_32px_-16px_rgb(14_24_56/0.35)] transition-[transform,opacity] duration-300 ease-out motion-reduce:transition-none max-bp768:block",
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-full opacity-0",
      )}
    >
      <div className="mx-auto grid max-w-[34rem] grid-cols-[auto_1fr] gap-3">
        <a
          href={practice.links.call}
          data-track="call_click"
          data-track-place="sticky"
          className="inline-flex min-h-13 items-center justify-center gap-2 rounded-btn border border-line px-5 font-semibold text-ink [&_svg]:size-4.5 [&_svg]:text-link"
        >
          <Phone aria-hidden /> Call
        </a>
        <a
          href="#book"
          data-request-modal
          data-track="cta_click"
          data-track-place="sticky"
          className="inline-flex min-h-13 items-center justify-center rounded-btn bg-primary px-5 font-semibold text-on-primary"
        >
          {OFFER.ctaShort}
        </a>
      </div>
    </div>
  );
}
