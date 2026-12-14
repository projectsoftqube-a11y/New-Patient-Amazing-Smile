/**
 * Conversion events, pushed to window.dataLayer for GTM / Meta Pixel / Conversions API
 * to pick up later. No third-party script is loaded by the site itself.
 *
 * Meta health-and-wellness rules + HIPAA: events carry NO form values, no insurance answer,
 * no free text and no treatment words. Names stay generic: "lead", "call_click",
 * "text_click", "cta_click". The page URL is "/" and the thank-you URL is "/thanks".
 */

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
  }
}

export type TrackEvent = "lead" | "call_click" | "text_click" | "cta_click" | "directions_click";

export function track(event: TrackEvent, extra: Record<string, string> = {}) {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer ?? [];
  window.dataLayer.push({ event, page_path: window.location.pathname, ...extra });
}

/** sessionStorage key: the form sets it on success; /thanks reads it once to fire "lead". */
export const LEAD_FLAG = "asbd-offer-lead";
