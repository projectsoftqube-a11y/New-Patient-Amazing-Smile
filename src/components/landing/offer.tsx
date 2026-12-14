import { ArrowRight, Check, Info } from "lucide-react";
import { offerSection } from "@/config/landing";
import { OFFER } from "@/config/offer";

/**
 * EXPLAIN the offer. One graphic idea: the price as a ticket (notched navy card), the one
 * place on the page the price is this big. Right column: what's included, then the thing
 * rivals hide in fine print (what happens if gum disease is found), then the terms.
 * Every line comes from offer.ts.
 */
export function Offer() {
  return (
    <section
      id="offer"
      aria-labelledby="offer-title"
      className="bg-surface section max-bp768:py-10"
    >
      <div className="container-site grid grid-cols-12 items-start gap-x-grid gap-y-10 max-bp768:gap-y-7">
        <div className="sticky top-[calc(var(--spacing-header)+2rem)] col-span-5 max-bp992:static max-bp992:col-span-12">
          <div
            className="relative isolate overflow-hidden rounded-[1.5rem] bg-primary px-8 pt-8 pb-9 text-on-primary [--notch:62%] max-bp768:px-5 max-bp768:pt-5 max-bp768:pb-5 max-bp768:[--notch:56%]"
            style={{
              WebkitMask:
                "radial-gradient(circle 1rem at 0 var(--notch), transparent 98%, var(--color-ink)) left / 51% 100% no-repeat, radial-gradient(circle 1rem at 100% var(--notch), transparent 98%, var(--color-ink)) right / 51% 100% no-repeat",
              mask: "radial-gradient(circle 1rem at 0 var(--notch), transparent 98%, var(--color-ink)) left / 51% 100% no-repeat, radial-gradient(circle 1rem at 100% var(--notch), transparent 98%, var(--color-ink)) right / 51% 100% no-repeat",
            }}
          >
            <p className="text-label font-semibold tracking-[0.14em] text-accent-300 uppercase">
              New patient special
            </p>
            {/* Phones: price and what it buys side by side, to keep the ticket short */}
            <div className="max-bp768:mt-2 max-bp768:flex max-bp768:items-center max-bp768:gap-4">
              <p className="mt-4 flex items-start font-display leading-none font-bold tracking-[-0.04em] max-bp768:mt-0">
                <span className="mt-[0.35em] text-[clamp(1.75rem,1.4rem+1.5vw,2.75rem)]">$</span>
                <span className="text-[clamp(5.5rem,4rem+7vw,10rem)] tabular-nums max-bp768:text-[4.25rem]">
                  {OFFER.price}
                </span>
              </p>
              <p className="mt-3 font-display text-h4 font-semibold max-bp768:mt-0 max-bp768:text-lead max-bp768:leading-snug">
                {OFFER.includesShort}
              </p>
            </div>
            <div
              aria-hidden
              className="mt-7 border-t border-dashed border-on-primary/30 max-bp768:mt-4"
            />
            <p className="mt-6 text-small text-accent-100 max-bp768:mt-4">{OFFER.eligibility}</p>
            <a
              href="#book"
              data-request-modal
              data-track="cta_click"
              data-track-place="offer"
              className="mt-5 inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-btn bg-canvas px-6 font-semibold text-primary transition-colors hover:bg-accent-100 max-bp768:mt-3 max-bp768:min-h-12 [&_svg]:size-5"
            >
              {OFFER.cta} <ArrowRight aria-hidden />
            </a>
          </div>
        </div>

        <div className="col-span-6 col-start-7 max-bp992:col-span-12 max-bp992:col-start-1">
          <h2 id="offer-title" className="type-h2 text-balance max-bp768:type-h3">
            {offerSection.title}
          </h2>
          <ul className="mt-8 border-t border-line max-bp768:mt-4">
            {OFFER.includes.map((item) => (
              <li
                key={item.title}
                className="flex gap-4 border-b border-line py-5 max-bp768:gap-3 max-bp768:py-3"
              >
                <span
                  aria-hidden
                  className="mt-0.5 inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-accent-100 text-link max-bp768:size-6 [&_svg]:size-4.5 max-bp768:[&_svg]:size-3.5"
                >
                  <Check strokeWidth={2.5} />
                </span>
                <span>
                  <span className="block font-display text-h5 font-semibold text-ink">
                    {item.title}
                  </span>
                  <span className="mt-1 block type-body text-copy max-bp768:mt-0.5 max-bp768:type-small">
                    {item.text}
                  </span>
                </span>
              </li>
            ))}
          </ul>

          <aside
            aria-labelledby="gum-note-title"
            className="mt-8 rounded-[1.25rem] border border-l-4 border-line border-l-accent-500 bg-canvas p-6 max-bp768:mt-5 max-bp768:p-4"
          >
            <p
              id="gum-note-title"
              className="flex items-center gap-2 font-semibold text-ink [&_svg]:size-5 [&_svg]:text-link"
            >
              <Info aria-hidden /> {offerSection.gumNote.title}
            </p>
            <p className="mt-2 type-body text-copy max-bp768:type-small">
              {offerSection.gumNote.text}
            </p>
          </aside>

          <div className="mt-6 max-bp768:mt-4">
            <p className="text-small font-semibold text-ink">Offer terms</p>
            <ul className="mt-1 list-disc pl-5 type-small marker:text-muted">
              {OFFER.terms.map((term) => (
                <li key={term}>{term}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
