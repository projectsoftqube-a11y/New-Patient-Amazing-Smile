/**
 * Conversion events, pushed to window.dataLayer. Google Tag Manager (GTM-W726RFKJ, loaded in
 * the root layout) picks them up and sends them on to GA4; Clarity also loads through GTM.
 * The site loads no gtag.js, GA4 or Clarity script of its own: adding one double-counts.
 *
 * Event names are fixed: GTM triggers are bound to them. Clicks (call_click, text_click,
 * cta_click, directions_click) come from TrackClicks; form_start and generate_lead come from
 * the lead form (Developer handoff, 18 Dec 2026); "lead" fires on /thanks.
 *
 * Meta health-and-wellness rules + HIPAA: events carry NO form values, no name, phone,
 * email, insurance answer, free text or treatment words. "A form was sent, from the hero
 * form" is all that is measured. The page URL is "/" and the thank-you URL is "/thanks".
 */

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
  }
}

export type TrackEvent =
  | "lead"
  | "form_start"
  | "generate_lead"
  | "call_click"
  | "text_click"
  | "cta_click"
  | "directions_click";

/** Which lead form: the one in the hero, or the pop-up every "Request" button opens. */
export type FormPlace = "hero" | "popup";

export function track(event: TrackEvent, extra: Record<string, string> = {}) {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer ?? [];
  window.dataLayer.push({ event, page_path: window.location.pathname, ...extra });
}

/** First interaction with a lead form. Use the useFormStart hook, which fires it once. */
export function trackFormStart(place: FormPlace) {
  track("form_start", { place });
}

/**
 * A lead the server action has confirmed as sent. Never on the button click and never
 * optimistically: a failed or rejected request is not a lead.
 */
export function trackLeadSubmitted(place: FormPlace) {
  track("generate_lead", { place });
}

/** sessionStorage key: the form sets it on success; /thanks reads it once to fire "lead". */
export const LEAD_FLAG = "asbd-offer-lead";
