"use client";

import { useEffect } from "react";
import { track, type TrackEvent } from "@/lib/track";

/**
 * One listener for the whole page: any element with data-track="<event>" pushes that event
 * (call, text, directions and CTA clicks). Keeps tracking out of server components.
 */
export function TrackClicks() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const target = (event.target as Element | null)?.closest<HTMLElement>("[data-track]");
      const name = target?.dataset.track as TrackEvent | undefined;
      if (!name) return;
      track(name, target?.dataset.trackPlace ? { place: target.dataset.trackPlace } : {});
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);
  return null;
}
