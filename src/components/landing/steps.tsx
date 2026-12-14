import { steps } from "@/config/landing";

/**
 * EXPLAIN how (process-steps block, adapted). One graphic idea: stroke-only numerals on a
 * hairline rail. Four columns on desktop, two on tablets, a vertical timeline on phones.
 */
export function Steps() {
  // Hidden on phones (client request, 11 Dec): the form and the hero already explain it.
  return (
    <section aria-labelledby="steps-title" className="bg-canvas section max-bp768:hidden">
      <div className="container-site">
        <h2 id="steps-title" className="max-w-[20ch] type-h2 text-balance">
          {steps.title}
        </h2>
        <ol className="relative mt-stack grid grid-cols-4 gap-8 max-bp1200:grid-cols-2 max-bp576:grid-cols-1 max-bp576:gap-0 max-bp576:border-l max-bp576:border-line max-bp576:pl-8">
          <span
            aria-hidden
            className="absolute top-[2.6rem] right-0 left-0 h-px bg-line max-bp1200:hidden"
          />
          {steps.items.map((step, i) => (
            <li key={step.title} className="relative max-bp576:pb-9 max-bp576:last:pb-0">
              <span
                aria-hidden
                className="relative inline-block bg-canvas pr-4 font-display text-[clamp(3.25rem,2.5rem+3.5vw,5.5rem)] leading-none font-bold text-transparent [-webkit-text-stroke:1.5px_var(--color-ink)]"
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <span
                aria-hidden
                className="absolute top-2 -left-[2.4rem] hidden size-3 rounded-full bg-primary ring-4 ring-canvas max-bp576:block"
              />
              <h3 className="mt-4 type-h4">
                <span className="sr-only">Step {i + 1}: </span>
                {step.title}
              </h3>
              <p className="mt-2 max-w-[28ch] type-body max-bp1200:max-w-[40ch]">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
