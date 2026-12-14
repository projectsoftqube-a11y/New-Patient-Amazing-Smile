import { ArrowRight, ShieldCheck } from "lucide-react";
import { offerBand } from "@/config/landing";
import { OFFER } from "@/config/offer";

/**
 * PERSUADE (repeat the offer), laid out like the Hampton page's navy offer band: tag, the
 * offer with its price, the confirmed "prices first" promise and one button that opens the
 * pop-up form. The asterisk points at the real offer terms, printed right under the button.
 */
export function OfferBand() {
  return (
    <section aria-labelledby="offer-band-title" className="bg-canvas section-sm">
      <div className="container-site">
        <div className="rounded-[1.75rem] px-[clamp(1.25rem,0.5rem+4vw,4.5rem)] py-[clamp(2.5rem,1.75rem+3vw,4.5rem)] text-center theme-brand">
          <p className="inline-flex max-w-full items-center gap-2 rounded-full border border-line px-3.5 py-1.5 type-eyebrow [&_svg]:size-3.5 [&_svg]:shrink-0">
            <ShieldCheck aria-hidden /> {offerBand.tag}
          </p>

          <h2
            id="offer-band-title"
            className="mx-auto mt-5 max-w-[20ch] font-display text-[clamp(1.875rem,1.2rem+2.8vw,3.5rem)] leading-[1.08] font-bold tracking-[-0.03em] text-balance text-ink"
          >
            {offerBand.title}{" "}
            <span className="whitespace-nowrap text-eyebrow">${OFFER.price}*</span>
          </h2>

          <p className="mx-auto mt-4 type-lead max-w-[38rem]">{offerBand.text}</p>

          <a
            href="#book"
            data-request-modal
            data-track="cta_click"
            data-track-place="offer-band"
            className="mt-8 inline-flex min-h-14 items-center justify-center gap-2 rounded-btn bg-primary px-8 text-lead font-semibold text-on-primary transition-colors hover:bg-primary-hover max-bp481:w-full [&_svg]:size-5"
          >
            {OFFER.cta} <ArrowRight aria-hidden />
          </a>

          <p className="mx-auto mt-5 max-w-[40rem] type-small">* {OFFER.terms.join(" ")}</p>
        </div>
      </div>
    </section>
  );
}
