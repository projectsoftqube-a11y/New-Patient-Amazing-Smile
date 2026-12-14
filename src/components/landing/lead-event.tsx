"use client";

import { useEffect } from "react";
import { LEAD_FLAG, track } from "@/lib/track";

/**
 * Fires the "lead" conversion on arrival at /thanks, once. Only a real form submission sets
 * the one-time flag, so refreshing or opening /thanks directly isn't counted. The event has
 * no form values in it (Meta health rules, HIPAA).
 */
export function LeadEvent() {
  useEffect(() => {
    let isLead = false;
    try {
      isLead = sessionStorage.getItem(LEAD_FLAG) === "1";
      sessionStorage.removeItem(LEAD_FLAG);
    } catch {
      // Storage blocked: no event rather than a false one
    }
    if (isLead) track("lead");
  }, []);
  return null;
}
