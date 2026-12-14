"use client";

import { useEffect } from "react";

/**
 * Lenis smooth scroll for the ad landing page, kept as light as possible:
 * - Loaded after hydration with a dynamic import, so it never delays the hero (LCP) or
 *   adds to the first JS download.
 * - Lenis runs its own single rAF loop (autoRaf). The page has no GSAP/ScrollTrigger,
 *   so there is nothing to share a ticker with.
 * - Mouse and trackpad only. Phones and tablets (no hover, coarse pointer) never download
 *   Lenis: their native momentum scroll is already smooth, and CSS scroll-behavior glides
 *   their #book jumps (globals.css, html:not(.lenis)).
 * - Reduced-motion users get no Lenis at all: native scrolling and instant jumps.
 * - Anchor clicks are handled here, not by Lenis' `anchors` option, so focus also moves to
 *   the target (skip link and "Book" buttons stay keyboard and screen-reader friendly).
 */
const easeOutCubic = (t: number) => 1 - (1 - t) ** 3;

export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (window.matchMedia("(hover: none) and (pointer: coarse)").matches) return;

    let cancelled = false;
    let cleanup = () => {};

    void import("lenis").then(({ default: Lenis }) => {
      if (cancelled) return;

      const lenis = new Lenis({
        autoRaf: true,
        // Snappy, not floaty: 0.16 catches up ~60% faster than the Lenis default (0.1),
        // and each wheel notch travels 20% further.
        lerp: 0.16,
        wheelMultiplier: 1.2,
        smoothWheel: true,
        allowNestedScroll: true,
        stopInertiaOnNavigate: true,
        // The pop-up form scrolls natively; never smooth-scroll the page from inside it
        prevent: (node) => node.closest("dialog") !== null,
      });

      const onClick = (event: MouseEvent) => {
        if (event.defaultPrevented || event.button !== 0) return;
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

        const link = (event.target as Element | null)?.closest?.<HTMLAnchorElement>('a[href^="#"]');
        const id = link?.getAttribute("href")?.slice(1);
        const target = id ? document.getElementById(decodeURIComponent(id)) : null;
        if (!target) return;

        event.preventDefault();
        // Re-sync first: scroll restoration, keyboard focus or find-in-page can move the page
        // natively and leave Lenis with an old position, which would overshoot the target.
        lenis.scrollTo(window.scrollY, { immediate: true, force: true });
        const padding =
          parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
        const y = target.getBoundingClientRect().top + window.scrollY - padding;
        // Fixed 0.8 s glide (ease-out), however far down the form is
        lenis.scrollTo(y, { duration: 0.8, easing: easeOutCubic, force: true });
        history.replaceState(null, "", `#${id}`);
        if (!target.matches("a, button, input, select, textarea, [tabindex]")) {
          target.setAttribute("tabindex", "-1");
        }
        target.focus({ preventScroll: true });
      };

      document.addEventListener("click", onClick);
      cleanup = () => {
        document.removeEventListener("click", onClick);
        lenis.destroy();
      };
    });

    return () => {
      cancelled = true;
      cleanup();
    };
  }, []);

  return null;
}
