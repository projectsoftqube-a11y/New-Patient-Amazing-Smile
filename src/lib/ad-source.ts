/**
 * Ad attribution for lead emails. The Meta ad link carries UTM tags, for example
 * ?utm_source=facebook&utm_medium=paid&utm_campaign={{campaign.name}}&utm_content={{ad.name}}
 * The form sends them as hidden fields so the practice can see which ad each request came
 * from. They go only to the practice inbox: never to Meta, analytics or the URL of /thanks.
 */

export const AD_PARAMS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
] as const;

export type AdParam = (typeof AD_PARAMS)[number];
export type AdSource = Partial<Record<AdParam, string>>;

const STORE = "asbd-ad-source";

function fromUrl(): AdSource {
  const params = new URLSearchParams(window.location.search);
  const found: AdSource = {};
  for (const key of AD_PARAMS) {
    const value = params.get(key);
    if (value) found[key] = value.slice(0, 100);
  }
  return found;
}

/**
 * Browser only, for useSyncExternalStore: the tags as a JSON string (stable between calls).
 * Tags in this URL win; otherwise the ones saved when the visitor first landed.
 */
export function adSourceSnapshot(): string {
  const found = fromUrl();
  if (Object.keys(found).length) return JSON.stringify(found);
  try {
    return sessionStorage.getItem(STORE) ?? "{}";
  } catch {
    return "{}";
  }
}

/** Browser only: keep the landing URL tags for the rest of the visit. */
export function rememberAdSource() {
  const found = fromUrl();
  if (!Object.keys(found).length) return;
  try {
    sessionStorage.setItem(STORE, JSON.stringify(found));
  } catch {
    // Storage blocked: the tags still work while the URL keeps them
  }
}

/** Server: one readable, sanitised line for the lead email. */
export function describeAdSource(data: FormData): string {
  const clean = (key: AdParam) =>
    String(data.get(key) ?? "")
      .replace(/[^\p{L}\p{N} _.,:|+/()&'-]/gu, "")
      .trim()
      .slice(0, 100);

  const source = [clean("utm_source"), clean("utm_medium")].filter(Boolean).join(" / ");
  const parts = [
    source,
    clean("utm_campaign") && `campaign: ${clean("utm_campaign")}`,
    clean("utm_content") && `ad: ${clean("utm_content")}`,
    clean("utm_term") && `audience: ${clean("utm_term")}`,
  ].filter(Boolean);

  return parts.length ? parts.join(" · ") : "Link without ad tags";
}
