import Image from "next/image";
import { Check, Lock, MessageSquare, Phone } from "lucide-react";
import { booking, hero } from "@/config/landing";
import { images } from "@/config/images";
import { practice } from "@/config/site";
import { LeadForm } from "./lead-form";
import { RatingBadge } from "./rating";

/**
 * HERO (orient + convert), price-led like the Hampton Family Dental new-patient page
 * (client request, 9 Dec 2026), with Amazing Smiles’ own offer and facts.
 * - Desktop: offer, proof and a three-photo collage on the left; the short request form on
 *   the right (`id="book"`), with what the visit includes listed under it.
 * - Phones (client requests, 11 Dec): headline, the lead photo, then the form, and nothing
 *   else (no pill, lead, rating, checklist, extra photos or call row; the Google rating
 *   and call button live in the sticky header). Nothing here animates.
 * Message match with the Meta ad: keep the ad headline and this H1 the same.
 */
export function Hero() {
  const lead = images.galleryHero;
  const sideA = images.homeHero;
  const sideB = images.specialsHero;

  return (
    <section
      aria-labelledby="hero-title"
      className="overflow-x-clip bg-surface pt-[clamp(1.75rem,1rem+3vw,4.5rem)] pb-[clamp(2.5rem,1.5rem+4vw,5.5rem)]"
    >
      <div className="container-site grid grid-cols-12 items-start gap-x-grid gap-y-8 max-bp992:gap-y-6 max-bp768:gap-y-5">
        <div className="col-span-7 max-bp1200:col-span-6 max-bp992:contents">
          {/* Offer + proof */}
          <div className="max-bp992:order-1 max-bp992:col-span-12 max-bp992:text-center">
            <p className="type-eyebrow">{hero.eyebrow}</p>

            <h1
              id="hero-title"
              className="mt-3 font-display text-[clamp(2.625rem,1.6rem+3.8vw,5.25rem)] leading-[1.04] font-bold tracking-[-0.035em] text-ink max-bp992:text-[clamp(1.75rem,8.4vw,4rem)] max-bp992:whitespace-nowrap"
            >
              {hero.title.before}{" "}
              {/* The price carries the line: brand blue with a hand-drawn swoosh under it. */}
              <span className="relative inline-block text-link">
                {hero.title.price}
                <svg
                  aria-hidden
                  viewBox="0 0 120 14"
                  preserveAspectRatio="none"
                  className="pointer-events-none absolute bottom-[-0.04em] left-[-4%] h-[0.16em] w-[108%] text-accent-400 max-bp992:bottom-[-0.14em] max-bp992:h-[0.2em]"
                >
                  <path
                    d="M3 9.5C28 4 62 2.5 117 6.5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="5"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
              {/* Desktop: two lines. Stacked layouts: one line, sized to fit 320px. */}
              <br className="max-bp992:hidden" /> {hero.title.after}
            </h1>

            <p className="mt-2 hidden type-lead font-semibold text-ink max-bp768:block">
              {hero.sub}
            </p>

            <p className="mt-5 inline-flex max-w-full items-center gap-2.5 rounded-full border border-accent-300 bg-canvas py-2 pr-4 pl-2 font-semibold text-ink shadow-[0_3px_14px_-8px_rgb(14_24_56/0.5)] max-bp768:hidden">
              <span className="inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-primary text-on-primary [&_svg]:size-3.5">
                <Check aria-hidden strokeWidth={3.2} />
              </span>
              {hero.pill}
            </p>

            <p className="mt-5 type-lead max-w-[34rem] text-copy max-bp992:mx-auto max-bp768:hidden">
              {hero.lead}
            </p>

            {/* Phones show the rating in the header instead. */}
            <RatingBadge place="hero" className="mt-6 max-bp768:hidden" />
          </div>

          {/* Collage: the smiling patient leads, two care photos beside it. Stacked (≤991px): the
              lead photo sits right under the headline, short enough that the form starts on the
              first screen too (client request, 11 Dec); the two care photos move below the form. */}
          {lead.src && sideA.src && sideB.src && (
            <div className="mt-8 flex h-72 gap-3 max-bp1200:h-64 max-bp992:contents">
              <figure className="relative w-[56%] overflow-hidden rounded-[1.25rem] bg-accent-100 ring-1 ring-line max-bp992:order-2 max-bp992:col-span-12 max-bp992:aspect-[2.2/1] max-bp992:w-full max-bp768:rounded-2xl">
                <Image
                  src={lead.src}
                  alt={lead.alt}
                  fill
                  fetchPriority="high"
                  loading="eager"
                  quality={85}
                  placeholder="blur"
                  sizes="(max-width: 991px) 92vw, (max-width: 1199px) 28vw, 26vw"
                  className="object-cover"
                  style={{ objectPosition: "30% 35%" }}
                />
              </figure>

              <div className="flex w-[44%] flex-col gap-3 max-bp992:order-4 max-bp992:col-span-12 max-bp992:grid max-bp992:w-full max-bp992:grid-cols-2 max-bp768:hidden">
                {[sideA, sideB].map((photo) => (
                  <div
                    key={photo.alt}
                    className="relative flex-1 overflow-hidden rounded-[1.25rem] bg-accent-100 ring-1 ring-line max-bp992:aspect-[4/3]"
                  >
                    <Image
                      src={photo.src!}
                      alt={photo.alt}
                      fill
                      quality={75}
                      sizes="(max-width: 991px) 46vw, 20vw"
                      className="object-cover"
                      style={{ objectPosition: photo.position }}
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Low-commitment options */}
          <div className="mt-6 max-bp992:order-5 max-bp992:col-span-12 max-bp992:mt-0 max-bp768:hidden">
            <div className="flex flex-wrap items-center gap-x-1 gap-y-1">
              <span className="mr-2 text-copy">Prefer to talk?</span>
              <a
                href={practice.links.call}
                data-track="call_click"
                data-track-place="hero"
                className="inline-flex min-h-11 items-center gap-2 rounded-btn px-2 font-semibold text-ink underline decoration-line decoration-2 underline-offset-[6px] hover:decoration-ink [&_svg]:size-4.5 [&_svg]:text-link"
              >
                <Phone aria-hidden /> Call {practice.phone.display}
              </a>
              <span aria-hidden className="text-muted">
                ·
              </span>
              <a
                href={practice.links.text}
                data-track="text_click"
                data-track-place="hero"
                className="inline-flex min-h-11 items-center gap-2 rounded-btn px-2 font-semibold text-ink underline decoration-line decoration-2 underline-offset-[6px] hover:decoration-ink [&_svg]:size-4.5 [&_svg]:text-link"
              >
                <MessageSquare aria-hidden /> Text
              </a>
            </div>
            <p className="mt-2 type-small">
              {hero.insuranceNote}{" "}
              <a href="#insurance" className="link">
                {hero.insuranceLink}
              </a>
            </p>
          </div>
        </div>

        {/* The request form, with what the visit includes right under the button */}
        <div
          id="book"
          className="col-[8/span_5] max-bp1200:col-[7/span_6] max-bp992:order-3 max-bp992:col-span-12"
        >
          <div className="rounded-[1.5rem] border border-line bg-canvas p-[clamp(1.25rem,0.8rem+1.6vw,2rem)] shadow-card">
            {/* Heading kept for screen readers only: the button says what the form does. */}
            <h2 id="book-title" className="sr-only">
              {booking.title}
            </h2>
            <LeadForm variant="compact" noteId="form-note" place="hero" />
            <p
              id="form-note"
              className="mt-4 flex gap-2 type-small [&_svg]:mt-0.5 [&_svg]:size-4 [&_svg]:shrink-0"
            >
              <Lock aria-hidden />
              <span>
                {booking.privacy}{" "}
                <a href={practice.links.privacy} target="_blank" rel="noopener" className="link">
                  Privacy policy
                </a>
              </span>
            </p>
          </div>

          <ul aria-label="What your visit includes" className="mt-3 grid gap-2 max-bp768:hidden">
            {hero.included.map((item) => (
              <li
                key={item}
                className="flex items-center gap-3 rounded-[0.875rem] border border-line bg-canvas px-4 py-2.5 font-semibold text-ink shadow-[0_2px_10px_-6px_rgb(14_24_56/0.25)]"
              >
                <span className="inline-flex size-5.5 shrink-0 items-center justify-center rounded-full bg-primary text-on-primary [&_svg]:size-3">
                  <Check aria-hidden strokeWidth={3.4} />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
