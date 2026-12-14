import type { Metadata } from "next";
import { booking } from "@/config/landing";
import { OFFER } from "@/config/offer";
import { practice } from "@/config/site";

/**
 * Terms & Conditions for the request form's consent tick box (client request, 11 Dec 2026).
 * Neither this page nor the main site had terms, so this page only restates facts already
 * confirmed elsewhere (the offer terms in offer.ts, how contact details are used, no online
 * payment). It is not legal advice: the practice should review it before launch and replace
 * it with its own terms if it has them.
 */
export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: `Terms of the ${OFFER.name} offer and the request form at Amazing Smiles By Design.`,
  alternates: { canonical: "/terms" },
  robots: { index: false, follow: false },
};

export default function TermsPage() {
  return (
    <section aria-labelledby="terms-title" className="bg-canvas section">
      <div className="container-narrow prose-site">
        <h1 id="terms-title" className="type-h1">
          Terms &amp; Conditions
        </h1>

        <h2 className="mt-10 type-h3">The {OFFER.name}</h2>
        <p className="mt-3 type-body">
          The ${OFFER.price} visit includes a new-patient exam with {practice.dentist}, X-rays and a
          cleaning.
        </p>
        <ul className="mt-3 list-disc pl-5 type-body">
          {OFFER.terms.map((term) => (
            <li key={term}>{term}</li>
          ))}
          <li>
            If you need more care, you get a plan with prices first. Nothing extra is done without
            your OK.
          </li>
        </ul>

        <h2 className="mt-10 type-h3">The request form</h2>
        <ul className="mt-3 list-disc pl-5 type-body">
          <li>
            Sending the form is a request, not a booked appointment. We call you to pick a day and
            time.
          </li>
          <li>No payment is taken online.</li>
          <li>{booking.privacy}</li>
        </ul>

        <h2 className="mt-10 type-h3">Privacy</h2>
        <p className="mt-3 type-body">
          How we handle your details is explained in our{" "}
          <a href={practice.links.privacy} target="_blank" rel="noopener" className="link">
            Privacy Policy
          </a>
          .
        </p>

        <h2 className="mt-10 type-h3">Questions</h2>
        <p className="mt-3 type-body">
          Call or text{" "}
          <a href={practice.links.call} className="link">
            {practice.phone.display}
          </a>
          .
        </p>
      </div>
    </section>
  );
}
