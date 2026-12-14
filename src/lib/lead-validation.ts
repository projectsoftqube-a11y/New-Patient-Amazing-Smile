/**
 * Lead form rules, shared by the form (messages under each field) and the server action
 * (which re-checks everything, since a request can be sent without the page). One source,
 * so the two can never disagree.
 *
 * Privacy: the form asks for contact details and insurance status only. No health details,
 * no date of birth, no reason for visit. Nothing from it is ever sent to Meta or analytics.
 */

import { OFFER } from "@/config/offer";

export const insuranceOptions = [
  // short: the label on the one-tap buttons of the compact (pop-up) form
  {
    value: "none",
    label: "No insurance",
    short: "No",
    hint: `I want the $${OFFER.price} special`,
  },
  { value: "ppo", label: "I have insurance", short: "Yes", hint: null },
  { value: "unsure", label: "Not sure", short: "Not sure", hint: null },
] as const;

export const timeOptions = [
  { value: "morning", label: "Morning" },
  { value: "afternoon", label: "Afternoon" },
  { value: "any", label: "Any time" },
] as const;

export const fieldLimits = { name: 80, phone: 25, email: 120 } as const;

export type FieldName = "name" | "phone" | "email" | "insurance" | "time" | "consent";
export type FieldErrors = Partial<Record<FieldName, string>>;

export type LeadState =
  | { status: "idle" }
  | { status: "invalid"; errors: FieldErrors }
  | { status: "error"; message: string }
  | { status: "sent" };

/** Single-line text: trimmed, no line breaks (blocks header injection), capped */
const line = (data: FormData, key: string, max: number) =>
  String(data.get(key) ?? "")
    .replace(/[\r\n\t]+/g, " ")
    .trim()
    .slice(0, max);

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function phoneError(value: string) {
  if (!value) return "Please enter your phone number.";
  const digits = value.replace(/\D/g, "");
  if (digits.length < 10 || digits.length > 11) return "Please enter a 10-digit phone number.";
  return undefined;
}

export function nameError(value: string) {
  return value ? undefined : "Please enter your name.";
}

export function emailError(value: string) {
  return value && !EMAIL.test(value) ? "Please check your email address." : undefined;
}

/** The privacy policy + terms tick box (client request, 11 Dec). Never pre-ticked. */
export const CONSENT_ERROR = "Please tick the box to agree before sending.";

export function validateLead(data: FormData) {
  const errors: FieldErrors = {};
  const name = line(data, "name", fieldLimits.name);
  const phone = line(data, "phone", fieldLimits.phone);
  const email = line(data, "email", fieldLimits.email);
  const insurance = line(data, "insurance", 20);
  const time = line(data, "time", 20);
  const consent = line(data, "consent", 5) === "yes";

  const n = nameError(name);
  const p = phoneError(phone);
  const e = emailError(email);
  if (n) errors.name = n;
  if (p) errors.phone = p;
  if (e) errors.email = e;
  const insuranceOption = insuranceOptions.find((option) => option.value === insurance);
  // Optional: the short form (hero, pop-up) no longer asks. A value, when sent, must be valid.
  if (insurance && !insuranceOption) errors.insurance = "Please choose one.";
  const timeOption = timeOptions.find((option) => option.value === time);
  if (time && !timeOption) errors.time = "Please choose a time.";
  if (!consent) errors.consent = CONSENT_ERROR;

  const fields: [string, string][] = [
    ["Name", name],
    ["Phone", phone],
    ["Email", email || "Not given"],
    ["Dental insurance", insuranceOption?.label ?? "Not asked (short form)"],
    ["Best time to call", timeOption?.label ?? "Not given"],
    ["Agreed to privacy policy and terms", consent ? "Yes" : "No"],
  ];

  return { errors, fields, insurance: insuranceOption?.value };
}
