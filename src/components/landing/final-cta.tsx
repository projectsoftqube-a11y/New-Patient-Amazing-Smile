import { ArrowRight, MessageSquare, Phone } from "lucide-react";
import { LineGrid } from "@/components/graphics/patterns";
import { finalCta } from "@/config/landing";
import { OFFER } from "@/config/offer";
import { practice } from "@/config/site";

/**
 * CONVERT, last chance (cta-poster block, adapted). Logo-navy panel (theme-brand) with a
 * faint blueprint grid: one graphic idea. Book, call and text, then the address and
 * days open, so nobody has to scroll back up.
 */
export function FinalCta() {
  return (
    <section
      aria-labelledby="final-title"
      className="relative isolate overflow-hidden section theme-brand max-bp768:hidden"
    >
      <LineGrid size={56} className="opacity-60" />
      <div className="container-site grid grid-cols-12 items-end gap-x-grid gap-y-10">
        <div className="col-span-7 max-bp992:col-span-12">
          <h2 id="final-title" className="type-h1 text-balance">
            {finalCta.title}
          </h2>
          <p className="mt-5 type-lead max-w-[36rem]">{finalCta.text}</p>
        </div>

        <div className="col-span-4 col-start-9 grid gap-3 max-bp992:col-span-12 max-bp992:col-start-1 max-bp992:max-w-[30rem] max-bp576:max-w-none">
          <a
            href="#book"
            data-request-modal
            data-track="cta_click"
            data-track-place="final"
            className="inline-flex min-h-15 items-center justify-center gap-2 rounded-btn bg-primary px-6 text-lead font-semibold text-on-primary transition-colors hover:bg-primary-hover [&_svg]:size-5"
          >
            {OFFER.cta} <ArrowRight aria-hidden />
          </a>
          <div className="grid grid-cols-2 gap-3">
            <a
              href={practice.links.call}
              data-track="call_click"
              data-track-place="final"
              className="inline-flex min-h-13 items-center justify-center gap-2 rounded-btn border border-line px-4 font-semibold text-ink transition-colors hover:border-ink [&_svg]:size-4.5"
            >
              <Phone aria-hidden /> Call
            </a>
            <a
              href={practice.links.text}
              data-track="text_click"
              data-track-place="final"
              className="inline-flex min-h-13 items-center justify-center gap-2 rounded-btn border border-line px-4 font-semibold text-ink transition-colors hover:border-ink [&_svg]:size-4.5"
            >
              <MessageSquare aria-hidden /> Text
            </a>
          </div>
          <p className="mt-2 type-small">
            {practice.address.street}, {practice.address.city}, {practice.address.region} · Open
            Monday to Thursday
          </p>
        </div>
      </div>
    </section>
  );
}
