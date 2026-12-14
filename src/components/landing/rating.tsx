import { Star } from "lucide-react";
import { practice } from "@/config/site";
import { cn } from "@/lib/utils";

/** Five stars, filled to the rating. Decorative: the text next to it carries the meaning. */
export function StarRow({ className }: { className?: string }) {
  return (
    <span aria-hidden className={cn("inline-flex gap-0.5 text-star", className)}>
      {Array.from({ length: 5 }, (_, i) => (
        <Star key={i} className="size-[1.05em] fill-current" strokeWidth={0} />
      ))}
    </span>
  );
}

/**
 * Google's four-colour "G". The fills are Google's own brand colours (a third-party mark,
 * so they stay as they are instead of using our tokens). Decorative: the text names Google.
 */
export function GoogleG({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={cn("size-5 shrink-0", className)}>
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47a5.53 5.53 0 0 1-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09A11.99 11.99 0 0 0 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.27 14.29A7.2 7.2 0 0 1 4.89 12c0-.8.14-1.57.38-2.29V6.62H1.29A11.99 11.99 0 0 0 0 12c0 1.94.47 3.76 1.29 5.38l3.98-3.09Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0A11.99 11.99 0 0 0 1.29 6.62l3.98 3.09C6.22 6.86 8.87 4.75 12 4.75Z"
      />
    </svg>
  );
}

const ratingLabel = () => {
  const { rating, count } = practice.googleRating;
  return `Rated ${rating} out of 5 from ${count} Google reviews. Opens Google.`;
};

/**
 * Hero badge: Google "G", "4.8 ★★★★★" and "223 Google reviews", linked to the practice's
 * Google listing so the number can be checked. Values come from site.ts (re-check before launch).
 */
export function RatingBadge({ className, place }: { className?: string; place: string }) {
  const { rating, count } = practice.googleRating;
  return (
    <a
      href={practice.links.googleListing}
      target="_blank"
      rel="noopener"
      aria-label={ratingLabel()}
      data-track="cta_click"
      data-track-place={`rating-${place}`}
      className={cn(
        "inline-flex items-center gap-3 rounded-2xl border border-line bg-canvas py-2.5 pr-5 pl-3 shadow-card transition-colors hover:border-ink",
        className,
      )}
    >
      <span className="grid size-10 shrink-0 place-items-center rounded-full bg-surface">
        <GoogleG className="size-5.5" />
      </span>
      <span className="flex flex-col">
        <span className="flex items-center gap-2">
          <strong className="text-lead leading-none font-bold text-ink tabular-nums">
            {rating}
          </strong>
          <StarRow />
        </span>
        <span className="mt-1 type-small text-copy">
          <span className="tabular-nums">{count}</span> Google reviews
        </span>
      </span>
    </a>
  );
}

/** Header badge for phones: "G 4.8 ★", same link, the full rating in its accessible name. */
export function HeaderRating({ className }: { className?: string }) {
  return (
    <a
      href={practice.links.googleListing}
      target="_blank"
      rel="noopener"
      aria-label={ratingLabel()}
      data-track="cta_click"
      data-track-place="rating-header"
      className={cn(
        "inline-flex min-h-11 items-center gap-1.5 rounded-btn border border-line bg-canvas px-3 font-semibold text-ink",
        className,
      )}
    >
      <GoogleG className="size-4.5" />
      <span className="tabular-nums">{practice.googleRating.rating}</span>
      <Star aria-hidden className="size-4 fill-current text-star" strokeWidth={0} />
    </a>
  );
}
