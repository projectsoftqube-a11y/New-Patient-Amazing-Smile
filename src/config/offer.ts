/**
 * The new-patient offer: the ONE place its price, inclusions and terms live. Every line on
 * the page (hero, offer section, form, sticky bar, FAQ, footer terms) reads from here, so the
 * page always matches what the front desk honours. Confirmed by the practice on 9 Dec 2026.
 *
 * Honesty rules: no countdowns, "spots left" or end dates unless the practice gives a real
 * one. `deadline` and `spotsLeft` stay null until then.
 */
export const OFFER = {
  price: 99,
  /** Ad and hero wording. Keep the Meta ad headline identical (message match). */
  name: "$99 New Patient Visit",
  includesShort: "Exam, X-rays & Cleaning",
  includes: [
    {
      title: "A full exam with Dr. Dudhat",
      text: "He checks your teeth and gums, listens to what you want, and answers your questions.",
    },
    {
      title: "X-rays",
      text: "Digital X-rays give clear pictures with less radiation.",
    },
    {
      title: "A cleaning",
      text: "A regular cleaning by our team.",
    },
    {
      title: "Your plan, with prices",
      text: "If you need more care, you get a plan with prices first. Nothing extra is done without your OK.",
    },
  ],
  eligibility: "For new patients without dental insurance.",
  terms: [
    "For new patients without dental insurance.",
    "Can’t be combined with other offers or with insurance.",
    "Deep cleaning (scaling and root planing) is not included.",
  ],
  /** Real inputs only. null = no clock, no scarcity bar. */
  deadline: null as string | null,
  spotsLeft: null as number | null,
  cta: "Request my $99 visit",
  ctaShort: "Request $99 visit",
} as const;
