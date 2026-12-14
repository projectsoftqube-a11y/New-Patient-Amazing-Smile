/**
 * Shared Motion (motion/react) presets. Curves match the GSAP "site.*" eases and
 * the --ease-* tokens so both libraries feel identical.
 *
 * Use `m.*` components (not `motion.*`): <LazyMotion strict> in providers keeps the
 * Motion bundle small and throws if a full `motion.*` component sneaks in.
 */
import type { Variants } from "motion/react";

export const ease = {
  out: [0.16, 1, 0.3, 1],
  outQuint: [0.22, 1, 0.36, 1],
  inOut: [0.85, 0, 0.15, 1],
} as const;

/** whileInView config: reveal once, a little before the element is fully in view. */
export const inView = { once: true, amount: "some", margin: "0px 0px -10% 0px" } as const;

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: ease.out } },
};

export const stagger = (delayChildren = 0, staggerChildren = 0.08): Variants => ({
  hidden: {},
  show: { transition: { delayChildren, staggerChildren } },
});
