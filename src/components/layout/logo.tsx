import Link from "next/link";
import { site } from "@/config/site";
import { cn } from "@/lib/utils";

/**
 * The practice's supplied logo SVG, unchanged (4333 × 1010), copied from the main site.
 * It only works on light backgrounds, so never place it on navy (theme-dark / theme-brand).
 * A plain <img>: SVGs gain nothing from the image optimizer. `className` sizes the image (height).
 */
export function Logo({ className, priority = false }: { className?: string; priority?: boolean }) {
  return (
    <Link
      href="/"
      aria-label={`${site.name}, home`}
      className="inline-flex min-h-11 shrink-0 items-center"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/amazing-smiles-by-design-logo.svg"
        alt={site.name}
        width={4333}
        height={1010}
        fetchPriority={priority ? "high" : undefined}
        decoding="async"
        className={cn("h-12 w-auto", className)}
      />
    </Link>
  );
}
