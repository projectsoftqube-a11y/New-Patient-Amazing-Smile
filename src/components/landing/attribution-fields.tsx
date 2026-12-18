"use client";

import { useCallback, useEffect, useMemo, useRef, useSyncExternalStore } from "react";
import {
  ATTRIBUTION_KEYS,
  captureAttribution,
  resolveAttribution,
  type Attribution,
} from "@/lib/ad-source";
import { trackFormStart, type FormPlace } from "@/lib/track";

const noSubscribe = () => () => {};
// A string snapshot stays equal between reads, as useSyncExternalStore requires.
const snapshot = () => JSON.stringify(resolveAttribution());

/**
 * Hidden attribution fields for the lead form: the 5 UTM fields plus gclid, gbraid and
 * wbraid. Empty in the server HTML, filled in the browser from the URL or the 90-day cookie.
 */
export function AttributionFields() {
  const json = useSyncExternalStore(noSubscribe, snapshot, () => "{}");
  const attribution = useMemo(() => JSON.parse(json) as Attribution, [json]);

  // Save this visit's ad click so a later visit can still be attributed
  useEffect(() => {
    captureAttribution();
  }, []);

  return ATTRIBUTION_KEYS.map((key) => (
    <input key={key} type="hidden" name={key} value={attribution[key] ?? ""} />
  ));
}

/**
 * Fires form_start once per form, on the first interaction. Attach the returned callback to
 * the form's onFocusCapture (keyboard, mouse and tap) and onInputCapture (autofill and paste,
 * which some browsers do without focusing the field). The ref keeps it to one event.
 */
export function useFormStart(place: FormPlace) {
  const fired = useRef(false);
  return useCallback(() => {
    if (fired.current) return;
    fired.current = true;
    trackFormStart(place);
  }, [place]);
}
