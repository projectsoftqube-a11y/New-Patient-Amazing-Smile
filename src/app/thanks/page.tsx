import type { Metadata } from "next";
import { CheckCircle2, MessageSquare, Phone } from "lucide-react";
import { LeadEvent } from "@/components/landing/lead-event";
import { steps, thanks } from "@/config/landing";
import { practice } from "@/config/site";

/**
 * Thank-you page. Generic URL ("/thanks", no treatment words) for Meta's health-data rules.
 * Says what happens next and offers call/text for people who'd rather not wait.
 */
export const metadata: Metadata = {
  title: "Thank you",
  description:
    "Your request was sent. Our scheduling coordinator will call you to set up your visit.",
  alternates: { canonical: "/thanks" },
  robots: { index: false, follow: false },
};

export default function ThanksPage() {
  // Steps 2–4 of the first-visit steps: what happens from here
  const next = steps.items.slice(1);

  return (
    <section aria-labelledby="thanks-title" className="bg-surface section">
      <LeadEvent />
      <div className="container-narrow">
        <span
          aria-hidden
          className="inline-flex size-16 items-center justify-center rounded-full bg-accent-100 text-link [&_svg]:size-8"
        >
          <CheckCircle2 />
        </span>
        <h1 id="thanks-title" className="mt-6 type-h1 text-balance">
          {thanks.title}
        </h1>
        <p className="mt-4 type-lead max-w-[40rem]">{thanks.text}</p>

        <h2 className="mt-12 type-h4">What happens next</h2>
        <ol className="mt-4 border-t border-line">
          {next.map((step, i) => (
            <li key={step.title} className="flex gap-4 border-b border-line py-5">
              <span className="font-display text-h4 leading-none font-bold text-link tabular-nums">
                {i + 1}
              </span>
              <span>
                <span className="block font-semibold text-ink">{step.title}</span>
                <span className="mt-1 block type-body">{step.text}</span>
              </span>
            </li>
          ))}
        </ol>

        <div className="mt-10 rounded-[1.25rem] border border-line bg-canvas p-6">
          <p className="font-display text-h5 leading-[1.4] font-semibold text-ink">
            {thanks.callPrompt}
          </p>
          <div className="mt-4 flex flex-wrap gap-3 max-bp390:grid">
            <a
              href={practice.links.call}
              data-track="call_click"
              data-track-place="thanks"
              className="inline-flex min-h-13 items-center justify-center gap-2 rounded-btn bg-primary px-6 font-semibold text-on-primary transition-colors hover:bg-primary-hover [&_svg]:size-4.5"
            >
              <Phone aria-hidden /> Call {practice.phone.display}
            </a>
            <a
              href={practice.links.text}
              data-track="text_click"
              data-track-place="thanks"
              className="inline-flex min-h-13 items-center justify-center gap-2 rounded-btn border border-line px-6 font-semibold text-ink transition-colors hover:border-ink [&_svg]:size-4.5"
            >
              <MessageSquare aria-hidden /> Text us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
