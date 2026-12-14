import { OFFER } from "./offer";
import { practice } from "./site";

/**
 * Landing page copy. Facts come from the main site’s content files (Final v1) and the
 * practice’s answers of 9 Dec 2026; the offer comes from offer.ts.
 *
 * Writing rules for this page (Meta ads, mostly phones):
 * - Grade 5–7 reading level: short sentences, everyday words.
 * - Never say or hint that the reader has a dental problem (Meta personal-attributes policy).
 *   Talk about the visit and the care, not their teeth.
 * - No em dashes. No invented numbers, names, dates or urgency.
 */

const phone = practice.phone.display;

/**
 * Price-led hero, laid out like the Hampton Family Dental new-patient page (client request,
 * 9 Dec 2026) with Amazing Smiles’ own offer and facts.
 */
export const hero = {
  eyebrow: "New patients · Bensalem, PA",
  /** H1, “The $99 Smile Reset” (client asked for a bolder line, 11 Dec). Match the Meta ad headline. */
  title: { before: "The", price: `$${OFFER.price}`, after: "Smile Reset" },
  /** Phones only, under the H1 (the pill and lead are hidden there): what the $99 buys. */
  sub: "Exam + X-rays + cleaning, all in one visit.",
  pill: "Exam, X-rays & cleaning in one visit.",
  /** Under the form: what the visit includes (confirmed facts only) */
  included: [
    "A full new-patient exam with Dr. Dudhat",
    "Digital X-rays",
    "A cleaning with our team",
    "A plan with prices before any treatment",
  ],
  lead: "For new patients without dental insurance. See Dr. Keyur Dudhat and get a plan with prices before any treatment. Nothing extra is done without your OK.",
  insuranceNote: "Have dental insurance? We’re in-network with many PPO plans.",
  insuranceLink: "See how it works.",
};

/**
 * Real Google reviews, verbatim (spelling included), copied from the practice’s Google
 * listing by the team on 3 Nov 2026 (main site: content/pages/reviews.ts). Never reword,
 * shorten or tidy a review. Dates are left off: Google’s relative dates ("5 months ago")
 * go stale on a page that runs for months.
 */
export const reviews = {
  title: "What patients say on Google",
  items: [
    {
      quote:
        "Had such a great experience with Dr. Dudhat! He was very honest and forthcoming and had great bedside manner which is all very important to me. The staff in the office is lovely as well!",
      name: "Alexis Kirsch",
    },
    {
      quote:
        "This is the best dentist office I’ve ever been to! Everyone is so nice and welcoming, they do a painless cleaning and thorough checkup and the office is immaculate! Highly recommend!",
      name: "Melanie M",
    },
    {
      quote:
        "Just got my teeth cleaned. Super friendly staff, quick and gentle cleaning. my teeth look really nice now (: No pain. Nice office too. Would go back!",
      name: "Maruf Hossain",
    },
    {
      quote:
        "Smiles all around. Friendly staff, professional caring hygienist and doctor, and a beautiful, clean office.",
      name: "Susan Harder",
    },
    {
      quote:
        "Great experience here. Everyone is really friendly and the office is super clean. They make you feel comfortable and take good care of you. Definitely recommend!",
      name: "Anjali Davara",
    },
    {
      quote:
        "I had an absolutely good experience at this dental office. The staff were incredibly welcoming, the environment was comfortable and modern, and everything about the visit was just top-notch. Highly recommend.",
      name: "Renee Vento",
    },
    {
      quote:
        "Husband, daughter, and myself have all had pleasant experiences here. Always able to get an emergency appt (if needed). Very patient with my 10yo. Everyone in the office is super friendly and always welcoming.",
      name: "Emily Bernstein",
    },
    {
      quote: "We absolutely come there for the hygienist, Erin! She always goes above and beyond.",
      name: "Kristy Loteckie",
    },
  ],
};

export const offerSection = {
  title: `What your $${OFFER.price} visit includes`,
  gumNote: {
    title: "Deep cleaning? Priced first, booked later.",
    text: "A regular cleaning isn’t right for everyone. When a deep cleaning is needed, Dr. Dudhat shows you why and gives you the price before anything is done. You can book it for another day.",
  },
};

export const steps = {
  title: "How your first visit works",
  items: [
    {
      title: "Ask for your visit",
      text: `Fill in the short form, or call or text ${phone}.`,
    },
    {
      title: "We call you back",
      text: "Our scheduling coordinator calls to set a day and time. New patients can usually be seen within a week.",
    },
    {
      title: "Your visit",
      text: "Exam, X-rays and cleaning. You’re welcome to bring headphones and music.",
    },
    {
      title: "Your plan",
      text: "Dr. Dudhat explains what he found in plain words. You get prices before any treatment.",
    },
  ],
};

export const doctor = {
  title: "Meet Dr. Keyur Dudhat, DMD",
  paragraphs: [
    "Dr. Dudhat does your exam himself and explains what he sees in plain words. He grew up in Lansdale, PA, studied at Penn State and earned his dental degree at Temple University.",
    "He cares for the whole family, with extra training in dental implants and cosmetic dentistry. He also volunteers with Missions of Mercy, giving dental care to people in need across Pennsylvania.",
  ],
  facts: [
    { label: "Dental degree", value: "DMD, Temple University" },
    { label: "College", value: "Penn State University" },
    { label: "Hometown", value: "Lansdale, PA" },
  ],
  quote: {
    text: "He was very honest and forthcoming and had great bedside manner which is all very important to me.",
    name: "Alexis Kirsch, Google review",
  },
};

export const comfort = {
  title: "Made for people who don’t love the dentist",
  intro: "A calm visit, a clean office, and a team that explains things in plain words.",
  items: [
    {
      title: "Start from today",
      text: "However long it’s been, we look at where things are now and plan from there.",
    },
    {
      title: "Your pace",
      text: "Bring headphones and music if you like. You can also ask us about sedation options.",
    },
    {
      title: "See what we see",
      text: "Dr. Dudhat shows you what he sees on your X-rays and explains it in plain words. Then you decide.",
    },
    {
      title: "Prices first",
      text: "You get a plan with prices before any treatment. Nothing extra is done without your OK.",
    },
  ],
};

/** "Cost & coverage", laid out like the Hampton page (logos, "not listed" bar, 3 cards). */
export const insurance = {
  eyebrow: "Cost & coverage",
  title: "In-network with many PPO plans",
  lead: "Coverage depends on your plan, so call us and we’ll check it before your visit. We bill your insurance and track your claim.",
  notListed: {
    title: "Don’t see your plan?",
    text: "We work with many more PPO plans. Call and we’ll check your coverage.",
  },
  panel: {
    eyebrow: "Affordability",
    title: "Care within reach",
    lead: "Three ways to pay for your care.",
  },
  cards: [
    {
      title: "Dental insurance",
      text: "We’re in-network with many PPO plans, and we bill your insurance for you.",
      note: `The $${OFFER.price} special is for patients without insurance. You can still use the form: answer “Yes” to the insurance question.`,
    },
    {
      title: "No insurance? No problem.",
      text: `Start with the $${OFFER.price} new patient visit. After that, our membership plan covers 2 cleanings, 2 exams, routine X-rays and an emergency exam for $269 a year.`,
      note: "Kids 13 and under: $212 a year.",
    },
    {
      title: "Pay over time",
      text: "Spread the cost of treatment with CareCredit or Cherry.",
      note: "Ask our team which option suits your plan.",
    },
  ],
};

/** Navy band, laid out like the Hampton page’s offer band. */
export const offerBand = {
  tag: "New-patient special",
  title: "Exam + X-rays + cleaning",
  text: "Everything for a healthy start in one visit. You get a plan with prices before any treatment, and nothing extra is done without your OK.",
};

export const booking = {
  title: `Request your $${OFFER.price} visit`,
  privacy: "We only use your details to call you about your visit.",
};

/** Call / text / hours section (the form itself lives in the hero and the pop-up). */
export const contact = {
  title: "Rather call or text?",
  lead: "Ask a question or book by phone. We answer texts during office hours at",
};

export const faqs = {
  title: "Questions new patients ask",
  items: [
    {
      q: `Is $${OFFER.price} the full price?`,
      a: `Yes, for new patients without dental insurance. It covers your exam with Dr. Dudhat, X-rays, a regular cleaning and a written plan with prices. A deep cleaning isn’t included. If more care is needed, you see the price first and you decide.`,
    },
    {
      q: "What if I need a deep cleaning?",
      a: `Dr. Dudhat shows you why and gives you the price before anything is done. A deep cleaning isn’t part of the $${OFFER.price} visit. You can book it for another day.`,
    },
    {
      q: "I have dental insurance. Can I still come?",
      a: `Yes. We’re in-network with many PPO plans, and we bill your insurance for you. The $${OFFER.price} special is for patients without insurance. Call ${phone} to check your plan, or send the form and we’ll call you.`,
    },
    {
      q: "It’s been years since I saw a dentist. Is that OK?",
      a: "Yes. We look at where things are today and plan from there. You get prices before any treatment, and you decide what happens next.",
    },
    {
      q: "How soon can I get in?",
      a: "New patients can usually be seen within a week. We’re open Monday 8 am to 6 pm, Tuesday 8 am to 5 pm, Wednesday 8 am to 6 pm and Thursday 8 am to 2 pm.",
    },
    {
      q: "Where are you?",
      a: "3101 Bristol Road, Suite 1, Bensalem, PA 19020. We see patients from Bensalem, Trevose, Feasterville, Langhorne, Fairless Hills and nearby.",
    },
    {
      q: "Can I pay over time?",
      a: "Yes. You can spread the cost of treatment with CareCredit or Cherry. Patients without insurance can also join our membership plan for $269 a year.",
    },
  ],
};

export const finalCta = {
  title: `$${OFFER.price} exam, X-rays and cleaning with Dr. Dudhat`,
  text: "For new patients without dental insurance. Send the short form and we’ll call you to pick a time. New patients are usually seen within a week.",
};

export const thanks = {
  title: "Thanks! We got your request.",
  text: `Our scheduling coordinator will call you from ${phone} during office hours, Monday to Thursday, to set up your visit. Save the number so you know it’s us.`,
  callPrompt: "Rather not wait? Call or text us.",
};
