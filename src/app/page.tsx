import { Comfort } from "@/components/landing/comfort";
import { Contact } from "@/components/landing/contact";
import { Doctor } from "@/components/landing/doctor";
import { Faq } from "@/components/landing/faq";
import { FinalCta } from "@/components/landing/final-cta";
import { Hero } from "@/components/landing/hero";
import { Insurance } from "@/components/landing/insurance";
import { Offer } from "@/components/landing/offer";
import { OfferBand } from "@/components/landing/offer-band";
import { RequestModal } from "@/components/landing/request-modal";
import { Reviews } from "@/components/landing/reviews";
import { StickyBar } from "@/components/landing/sticky-bar";
import { Steps } from "@/components/landing/steps";

/**
 * New-patient landing page for Meta (Facebook/Instagram) ads. Price-led hero with the short
 * form in it (#book), laid out like the Hampton Family Dental new-patient page; then Google
 * reviews, Dr. Dudhat, the FAQ and insurance (client requests, 11 Dec), the offer, the steps, a call/text section, the sections that answer objections, the offer
 * band and one more call to book. Every "Request" button opens the pop-up form (RequestModal),
 * and falls back to jumping to #book without JavaScript.
 */
export default function LandingPage() {
  return (
    <>
      <Hero />
      <Reviews />
      <Doctor />
      <Faq />
      <Insurance />
      <Offer />
      <Steps />
      <Contact />
      <Comfort />
      <OfferBand />
      <FinalCta />
      <StickyBar />
      <RequestModal />
    </>
  );
}
