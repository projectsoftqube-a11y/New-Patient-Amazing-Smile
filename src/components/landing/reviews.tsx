import { ExternalLink } from "lucide-react";
import { reviews } from "@/config/landing";
import { practice } from "@/config/site";
import { cn } from "@/lib/utils";
import { GoogleG, StarRow } from "./rating";

/** Initial-letter avatars, like Google shows for reviewers without a photo. */
const avatarTones = ["bg-brand-800", "bg-accent-700", "bg-brand-600", "bg-accent-800"];

type Review = (typeof reviews.items)[number];

function ReviewCard({ review, index }: { review: Review; index: number }) {
  return (
    <li className="flex w-[22rem] shrink-0 max-bp481:w-[17.5rem]">
      <figure className="flex w-full flex-col rounded-card border border-line bg-canvas p-5 shadow-card">
        <figcaption className="flex items-center gap-3">
          <span
            aria-hidden
            className={cn(
              "grid size-10 shrink-0 place-items-center rounded-full font-semibold text-on-primary",
              avatarTones[index % avatarTones.length],
            )}
          >
            {review.name.charAt(0)}
          </span>
          <span className="min-w-0 flex-1 leading-tight">
            <span className="block truncate font-semibold text-ink">{review.name}</span>
            <span className="block type-small text-muted">Google review</span>
          </span>
          <GoogleG className="size-5" />
        </figcaption>
        <StarRow className="mt-4 text-body" />
        <blockquote className="mt-2 type-body text-copy">
          <p>&ldquo;{review.quote}&rdquo;</p>
        </blockquote>
      </figure>
    </li>
  );
}

/**
 * PROVE (volume), as a Google-style reviews widget (client request, 11 Dec): a Google summary
 * card (G, 4.8, stars, review count, link to the listing) and the real Google reviews,
 * verbatim, in a strip that moves on its own (CSS only, transform). It pauses on hover and
 * focus; with reduced motion it stops and becomes a swipe row. The second copy of the list
 * only closes the loop, so it is hidden from screen readers.
 */
export function Reviews() {
  const { rating, count } = practice.googleRating;

  return (
    <section
      aria-labelledby="reviews-title"
      className="overflow-x-clip border-y border-line bg-surface section-sm"
    >
      <div className="container-site flex flex-wrap items-end justify-between gap-x-grid gap-y-6">
        <div className="max-w-[34rem]">
          <p className="type-eyebrow">Google reviews</p>
          <h2 id="reviews-title" className="mt-3 type-h3 text-balance">
            {reviews.title}
          </h2>
        </div>

        {/* Summary card, laid out like Google's own rating widget */}
        <div className="flex items-center gap-4 rounded-card border border-line bg-canvas py-4 pr-4 pl-5 shadow-card max-bp576:w-full max-bp390:flex-wrap">
          <GoogleG className="size-9" />
          <div className="leading-tight">
            <p className="font-semibold text-ink">Google rating</p>
            <p className="mt-1 flex items-center gap-2">
              <span className="font-display text-h3 leading-none font-bold text-ink tabular-nums">
                {rating}
              </span>
              <StarRow className="text-lead" />
            </p>
            <p className="mt-1 type-small text-copy">
              Based on <span className="tabular-nums">{count}</span> reviews
            </p>
          </div>
          <a
            href={practice.links.googleListing}
            target="_blank"
            rel="noopener"
            data-track="cta_click"
            data-track-place="reviews-google"
            className="ml-auto inline-flex min-h-11 items-center gap-2 rounded-btn border border-line px-4 font-semibold whitespace-nowrap text-ink transition-colors hover:border-ink max-bp390:ml-0 max-bp390:w-full max-bp390:justify-center [&_svg]:size-4"
          >
            See all <ExternalLink aria-hidden />
            <span className="sr-only">Google reviews (opens in a new tab)</span>
          </a>
        </div>
      </div>

      {/* Moving strip, full width. Reduced motion: no movement, swipe instead. */}
      <div className="group mt-10 no-scrollbar overflow-hidden motion-reduce:overflow-x-auto max-bp768:mt-8">
        <div className="flex w-max animate-marquee [animation-duration:80s] group-focus-within:[animation-play-state:paused] group-hover:[animation-play-state:paused] motion-reduce:animate-none motion-reduce:px-[var(--spacing-gutter)] max-bp768:[animation-duration:60s]">
          <ul aria-label="Patient reviews from Google" className="flex gap-4 pr-4">
            {reviews.items.map((review, i) => (
              <ReviewCard key={review.name} review={review} index={i} />
            ))}
          </ul>
          <ul aria-hidden className="flex gap-4 pr-4 motion-reduce:hidden">
            {reviews.items.map((review, i) => (
              <ReviewCard key={review.name} review={review} index={i} />
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
