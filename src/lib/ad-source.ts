/**
 * Ad attribution for lead emails (Developer handoff, 18 Dec 2026).
 *
 * - Meta ad links carry UTM tags, e.g. ?utm_source=facebook&utm_medium=paid&
 *   utm_campaign={{campaign.name}}&utm_content={{ad.name}}
 * - Google Ads auto-tagging adds a click ID instead, never UTMs: gclid, or gbraid / wbraid on
 *   much of iPhone traffic. The raw click ID in the lead email lets the agency upload "this
 *   lead became a patient" back to Google Ads as an offline conversion.
 *
 * Browser: the values are kept in a first-party cookie for 90 days, so a visitor who clicks
 * an ad, leaves and comes back later to send the form is still attributed to the ad. The form
 * sends them as hidden fields. They describe the ad click, not the person, and they go only
 * to the practice inbox: never to the dataLayer, analytics, Meta or the URL of /thanks.
 */

const CLICK_ID_KEYS = ["gclid", "gbraid", "wbraid"] as const;
const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"] as const;

export const ATTRIBUTION_KEYS = [...CLICK_ID_KEYS, ...UTM_KEYS] as const;
export type AttributionKey = (typeof ATTRIBUTION_KEYS)[number];
export type Attribution = Partial<Record<AttributionKey, string>>;

const COOKIE_NAME = "asbd_attr";
const COOKIE_MAX_AGE_SECONDS = 60 * 60 * 24 * 90; // 90 days
// Caps keep the cookie well under the 4 KB browser limit.
const CLICK_ID_MAX = 512;
const UTM_MAX = 100;

const isClickId = (key: AttributionKey) => (CLICK_ID_KEYS as readonly string[]).includes(key);

/**
 * Click IDs are opaque tokens: anything not plausibly part of one is dropped. UTM values are
 * campaign and ad names, so spaces and common punctuation stay readable in the email. Either
 * way a crafted URL can't push arbitrary content into the lead email.
 */
function sanitise(key: AttributionKey, value: string): string {
  return isClickId(key)
    ? value.replace(/[^\w.\-~%+]/g, "").slice(0, CLICK_ID_MAX)
    : value
        .replace(/[^\p{L}\p{N} _.,:|+/()&'~%-]/gu, "")
        .trim()
        .slice(0, UTM_MAX);
}

function readCookie(name: string): string | null {
  const match = document.cookie.match(new RegExp(`(?:^|;\\s*)${name}=([^;]*)`));
  if (!match) return null;
  try {
    return decodeURIComponent(match[1]);
  } catch {
    return null;
  }
}

function writeCookie(name: string, value: string) {
  // SameSite=Lax is required: the visitor arrives by a top-level navigation from google.com
  // or facebook.com, and Strict would withhold the cookie on that first request.
  document.cookie =
    `${name}=${encodeURIComponent(value)}; path=/; max-age=${COOKIE_MAX_AGE_SECONDS}; SameSite=Lax` +
    (location.protocol === "https:" ? "; Secure" : "");
}

function fromStoredCookie(): Attribution {
  const raw = readCookie(COOKIE_NAME);
  if (!raw) return {};
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return {};
    const out: Attribution = {};
    for (const key of ATTRIBUTION_KEYS) {
      const value = (parsed as Record<string, unknown>)[key];
      if (typeof value === "string" && value) out[key] = sanitise(key, value);
    }
    return out;
  } catch {
    return {};
  }
}

function fromCurrentUrl(): Attribution {
  const params = new URLSearchParams(window.location.search);
  const out: Attribution = {};
  for (const key of ATTRIBUTION_KEYS) {
    const value = params.get(key);
    if (value) {
      const clean = sanitise(key, value);
      if (clean) out[key] = clean;
    }
  }
  return out;
}

/**
 * Browser only. The URL merged over the stored cookie, without saving anything.
 * Last touch on purpose: a new click ID replaces the whole stored set, click ID and UTMs
 * together, because a new gclid on an old campaign's UTMs would credit the wrong campaign.
 */
export function resolveAttribution(): Attribution {
  const stored = fromStoredCookie();
  const incoming = fromCurrentUrl();
  const hasNewClickId = CLICK_ID_KEYS.some((key) => incoming[key]);
  return hasNewClickId ? incoming : { ...stored, ...incoming };
}

/** Browser only: resolve and save to the cookie for 90 days. Safe to call more than once. */
export function captureAttribution(): Attribution {
  const merged = resolveAttribution();
  if (Object.keys(merged).length) writeCookie(COOKIE_NAME, JSON.stringify(merged));
  return merged;
}

// ---------------------------------------------------------------- server: the lead email

const fieldValue = (data: FormData, key: AttributionKey) =>
  sanitise(key, String(data.get(key) ?? ""));

/** One readable line for the lead email's "Came from" row. */
export function describeAdSource(data: FormData): string {
  const utm = (key: AttributionKey) => fieldValue(data, key);
  const source = [utm("utm_source"), utm("utm_medium")].filter(Boolean).join(" / ");
  const parts = [
    source,
    utm("utm_campaign") && `campaign: ${utm("utm_campaign")}`,
    utm("utm_content") && `ad: ${utm("utm_content")}`,
    utm("utm_term") && `audience: ${utm("utm_term")}`,
  ].filter(Boolean);

  if (parts.length) return parts.join(" · ");
  return describeClickId(data) ? "Google Ads (auto-tagged click)" : "Link without ad tags";
}

/**
 * The raw Google Ads click ID, labelled by type (e.g. "gclid: Cj0KCQ…"), for offline
 * conversion upload. Undefined when the visit didn't come from a Google Ads click.
 */
export function describeClickId(data: FormData): string | undefined {
  for (const key of CLICK_ID_KEYS) {
    const value = fieldValue(data, key);
    if (value) return `${key}: ${value}`;
  }
  return undefined;
}
