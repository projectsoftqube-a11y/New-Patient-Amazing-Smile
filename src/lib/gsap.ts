"use client";

/**
 * Single entry point for GSAP. Import gsap and plugins from HERE (never from "gsap"
 * directly) so plugins register exactly once and only what is used gets bundled.
 * All GSAP plugins are free (including SplitText); add others here when needed.
 */
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { CustomEase } from "gsap/CustomEase";
import { useGSAP as useGSAPBase } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(useGSAPBase, ScrollTrigger, SplitText, CustomEase);

  // Brand easing: the same curves as --ease-* in globals.css and lib/motion.ts.
  CustomEase.create("site.out", "0.16, 1, 0.3, 1");
  CustomEase.create("site.inOut", "0.85, 0, 0.15, 1");
  gsap.defaults({ ease: "site.out", duration: 1 });

  // Lenis drives scrolling; don't refresh on mobile address-bar resizes.
  ScrollTrigger.config({ ignoreMobileResize: true });
}

/**
 * useGSAP with a safety net: animations are decoration. If one throws (an element
 * gone after fast navigation, a plugin edge case) it is skipped and reverted so no
 * element stays hidden by a half-built from() tween. Dev builds still log a warning.
 */
const useGSAP: typeof useGSAPBase = (func, dependencies) => {
  const safe =
    typeof func === "function"
      ? (...args: Parameters<typeof func>) => {
          try {
            return func(...args);
          } catch (error) {
            if (process.env.NODE_ENV !== "production") console.warn("[animation skipped]", error);
            const context = args[0];
            queueMicrotask(() => context?.revert());
          }
        }
      : func;
  return useGSAPBase(safe, dependencies);
};

/** Media queries for gsap.matchMedia(): always branch on reduced motion. */
export const motionQueries = {
  motionOk: "(prefers-reduced-motion: no-preference)",
  reduce: "(prefers-reduced-motion: reduce)",
  desktop: "(min-width: 992px)",
  mobile: "(max-width: 991px)",
} as const;

export { gsap, ScrollTrigger, SplitText, CustomEase, useGSAP };
