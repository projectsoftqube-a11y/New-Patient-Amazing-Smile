import Image from "next/image";
import { Phone, ShieldCheck, Tag, Wallet } from "lucide-react";
import { insurance } from "@/config/landing";
import { carrierLogos } from "@/config/insurance";
import { practice } from "@/config/site";

const icons = [ShieldCheck, Tag, Wallet];

type Logo = (typeof carrierLogos)[number];

/** One carrier cell, shared by the phone marquee and the desktop grid so they can't drift. */
function CarrierCell({ carrier, marquee = false }: { carrier: Logo; marquee?: boolean }) {
  return (
    <div
      className={`flex h-20 items-center justify-center rounded-[1rem] border border-line bg-canvas px-4 max-bp576:h-18 ${
        marquee ? "w-40 shrink-0" : ""
      }`}
    >
      <Image
        src={carrier.logo}
        alt={marquee ? "" : carrier.name}
        sizes="140px"
        className={`w-auto max-w-full object-contain ${
          // Near-square marks (United Concordia) need more height to read at the same weight.
          carrier.logo.width / carrier.logo.height < 1.6 ? "max-h-14" : "max-h-9"
        }`}
      />
    </div>
  );
}

/**
 * ANSWER "how do I pay?", laid out like the Hampton page's "Cost & coverage" section:
 * 1. PPO logos: an even grid on desktop, one scrolling strip on phones (four rows of logos
 *    would cost a phone screen of height). Reduced motion: the strip stops and swipes.
 * 2. "Don't see your plan?" as a real call link, for the visitor most likely to leave.
 * 3. "Care within reach": insurance, membership and pay-over-time cards.
 * Logos only say who the office works with; they are not endorsements.
 */
export function Insurance() {
  const logos = carrierLogos.slice(0, 12);

  // Follows the FAQ on the same surface, so no top padding: the FAQ's bottom padding is the gap.
  return (
    <section
      id="insurance"
      aria-labelledby="insurance-title"
      className="bg-surface section pt-0 max-bp768:pb-10"
    >
      <div className="container-site">
        <div className="max-w-[46rem]">
          <p className="type-eyebrow">{insurance.eyebrow}</p>
          <h2 id="insurance-title" className="mt-3 type-h2 text-balance">
            {insurance.title}
          </h2>
          <p className="mt-4 type-lead">{insurance.lead}</p>
        </div>

        {/* Desktop and tablet: an even grid */}
        <ul
          aria-label="Insurance plans we accept"
          className="mt-stack grid grid-cols-6 gap-3 max-bp1200:grid-cols-4 max-bp768:hidden"
        >
          {logos.map((carrier) => (
            <li key={carrier.name}>
              <CarrierCell carrier={carrier} />
            </li>
          ))}
        </ul>

        {/* Phones: one row that scrolls by itself and can be swiped */}
        <div className="mt-8 hidden max-bp768:block">
          <p className="sr-only">
            Insurance plans we accept: {logos.map((carrier) => carrier.name).join(", ")}.
          </p>
          <div
            aria-hidden
            className="-mx-[var(--spacing-gutter)] no-scrollbar overflow-x-auto px-[var(--spacing-gutter)]"
          >
            <div className="flex w-max animate-marquee gap-2.5 [animation-duration:28s] motion-reduce:animate-none">
              {[...logos, ...logos].map((carrier, i) => (
                <CarrierCell key={`${carrier.name}-${i}`} carrier={carrier} marquee />
              ))}
            </div>
          </div>
        </div>

        <a
          href={practice.links.call}
          data-track="call_click"
          data-track-place="insurance-not-listed"
          className="group mt-3 flex items-center justify-between gap-4 rounded-[1rem] border border-dashed border-accent-500/60 bg-accent-50 px-5 py-4 transition-colors hover:border-solid hover:bg-canvas max-bp576:flex-col max-bp576:items-start"
        >
          <span className="flex items-center gap-3">
            <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-canvas text-link ring-1 ring-line transition-colors group-hover:bg-primary group-hover:text-on-primary [&_svg]:size-4.5">
              <Phone aria-hidden />
            </span>
            <span>
              <span className="block font-semibold text-ink">{insurance.notListed.title}</span>
              <span className="block type-small">{insurance.notListed.text}</span>
            </span>
          </span>
          <span className="font-semibold whitespace-nowrap text-link max-bp576:pl-13">
            {practice.phone.display}
          </span>
        </a>

        {/* Care within reach. Phones (client request, 11 Dec): no outer frame, tighter cards. */}
        <div className="mt-[clamp(3rem,2rem+3vw,4.5rem)] rounded-[1.75rem] border border-line bg-canvas p-[clamp(1.25rem,0.6rem+2.4vw,3rem)] shadow-card max-bp768:mt-10 max-bp768:rounded-none max-bp768:border-0 max-bp768:bg-transparent max-bp768:p-0 max-bp768:shadow-none">
          <div className="mx-auto max-w-[38rem] text-center">
            <p className="inline-flex items-center gap-2 rounded-full bg-accent-100 px-3 py-1.5 type-eyebrow max-bp768:hidden">
              <span aria-hidden className="size-1.5 rounded-full bg-link" />
              {insurance.panel.eyebrow}
            </p>
            <h3 className="mt-4 type-h2 text-balance max-bp768:mt-0 max-bp768:type-h3">
              {insurance.panel.title}
            </h3>
            <p className="mt-3 type-body max-bp768:mt-1.5">{insurance.panel.lead}</p>
          </div>

          <ul className="mt-8 grid grid-cols-3 gap-4 max-bp1200:grid-cols-1 max-bp768:mt-5 max-bp768:gap-3">
            {insurance.cards.map((card, i) => {
              const Icon = icons[i];
              return (
                <li
                  key={card.title}
                  className="flex gap-4 rounded-[1.25rem] border border-line bg-surface p-6 max-bp768:gap-3 max-bp768:bg-canvas max-bp768:p-4"
                >
                  <span
                    aria-hidden
                    className="inline-flex size-11 shrink-0 items-center justify-center rounded-[0.875rem] bg-canvas text-link ring-1 ring-line max-bp768:size-9 max-bp768:bg-accent-100 max-bp768:ring-0 [&_svg]:size-5 max-bp768:[&_svg]:size-4.5"
                  >
                    <Icon />
                  </span>
                  <div className="flex min-w-0 flex-1 flex-col">
                    <h4 className="type-h4 max-bp768:text-lead">{card.title}</h4>
                    <p className="mt-2 max-w-[62ch] flex-1 type-body max-bp768:mt-1">{card.text}</p>
                    <p className="mt-4 border-t border-line pt-3 text-small font-semibold text-ink max-bp768:mt-2.5 max-bp768:pt-2.5 max-bp768:text-body max-bp768:font-medium">
                      {card.note}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
