import { faqs } from "@/config/landing";
import { practice } from "@/config/site";

/**
 * ANSWER objections (faq-split block, adapted). Native <details>, so it works with no JS;
 * `name` makes it an exclusive accordion where supported. Sticky heading on desktop.
 * The first question answers the biggest objection (cost).
 */
export function Faq() {
  return (
    <section aria-labelledby="faq-title" className="bg-surface section max-bp768:py-10">
      <div className="container-site grid grid-cols-12 items-start gap-x-grid gap-y-8">
        <div className="sticky top-[calc(var(--spacing-header)+2rem)] col-span-4 max-bp992:static max-bp992:col-span-12">
          <h2 id="faq-title" className="type-h2 text-balance">
            {faqs.title}
          </h2>
          <p className="mt-4 type-body">
            Still have a question?{" "}
            <a
              href={practice.links.call}
              data-track="call_click"
              data-track-place="faq"
              className="font-semibold whitespace-nowrap link"
            >
              Call {practice.phone.display}
            </a>{" "}
            or{" "}
            <a
              href={practice.links.text}
              data-track="text_click"
              data-track-place="faq"
              className="font-semibold link"
            >
              send a text
            </a>
            .
          </p>
        </div>

        <div className="col-span-7 col-start-6 border-t border-line max-bp992:col-span-12 max-bp992:col-start-1">
          {faqs.items.map((item, i) => (
            <details key={item.q} name="faq" open={i === 0} className="group border-b border-line">
              <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-4 font-display text-h5 font-semibold text-ink [&::-webkit-details-marker]:hidden">
                {item.q}
                <span
                  aria-hidden
                  className="relative size-9 shrink-0 rounded-full border border-line transition-colors group-open:border-primary group-open:bg-primary"
                >
                  <span className="absolute top-1/2 left-1/2 h-0.5 w-3.5 -translate-1/2 bg-ink group-open:bg-on-primary" />
                  <span className="absolute top-1/2 left-1/2 h-3.5 w-0.5 -translate-1/2 bg-ink transition-transform duration-300 group-open:scale-y-0 group-open:bg-on-primary motion-reduce:transition-none" />
                </span>
              </summary>
              <p className="max-w-[60ch] pb-6 type-body">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
