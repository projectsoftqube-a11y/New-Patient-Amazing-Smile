"use client";

import {
  useActionState,
  useEffect,
  useId,
  useRef,
  useState,
  type FocusEvent,
  type FormEvent,
} from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, LoaderCircle } from "lucide-react";
import { OFFER } from "@/config/offer";
import { practice } from "@/config/site";
import { submitLead } from "@/lib/lead";
import {
  CONSENT_ERROR,
  emailError,
  fieldLimits,
  insuranceOptions,
  nameError,
  phoneError,
  timeOptions,
  type FieldErrors,
  type FieldName,
  type LeadState,
} from "@/lib/lead-validation";
import { LEAD_FLAG, trackLeadSubmitted, type FormPlace } from "@/lib/track";
import { cn } from "@/lib/utils";
import { AttributionFields, useFormStart } from "./attribution-fields";

const inputClass =
  "block min-h-[var(--field-h)] w-full rounded-[0.875rem] border border-line bg-canvas px-4 text-[1.0625rem] text-ink shadow-[inset_0_1px_2px_rgb(14_24_56/0.04)] transition-colors placeholder:text-muted hover:border-gray-200 focus:border-ring focus:outline-2 focus:outline-offset-0 focus:outline-ring aria-[invalid=true]:border-danger";

const initial: LeadState = { status: "idle" };

/**
 * New-patient request form. Phone-first: placeholder-only fields (labels kept for screen readers; client request, 11 Dec), the right keyboard and
 * autofill for each field, checks when you leave a field (not while typing), and inputs
 * ≥16px so iOS never zooms. Values are controlled, so nothing is lost when the server sends
 * an error back.
 * - "full" (the #book section): name, phone, optional email, insurance cards, best time.
 * - "compact" (hero and pop-up): name, phone and optional email; no insurance question
 *   (client request, 11 Dec), so the line under the button says who the $99 is for. The
 *   server accepts a request without insurance or best time.
 * Field ids come from useId, so both forms can live on the same page.
 * Tracking: form_start on the first interaction and generate_lead once the server confirms
 * the request was sent, both tagged with `place`. No form values ever go to the dataLayer.
 */
export function LeadForm({
  variant = "full",
  noteId,
  place,
}: {
  variant?: "full" | "compact";
  /** id of the privacy note under the form (aria-describedby) */
  noteId: string;
  /** Which form this is, for form_start / generate_lead: the hero form or the pop-up */
  place: FormPlace;
}) {
  const compact = variant === "compact";
  const uid = useId();
  const id = (field: string) => `${uid}-${field}`;
  const router = useRouter();
  const [state, action, pending] = useActionState(submitLead, initial);
  const [values, setValues] = useState({ name: "", phone: "", email: "", insurance: "", time: "" });
  const [touched, setTouched] = useState<FieldErrors>({});
  const [consent, setConsent] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  // form_start: once, on the first interaction with any field
  const onFirstInteraction = useFormStart(place);
  // generate_lead: once, and only after the server action has returned "sent"
  const leadTracked = useRef(false);

  const serverErrors = state.status === "invalid" ? state.errors : {};
  const errors: FieldErrors = { ...serverErrors, ...touched };

  useEffect(() => {
    if (state.status !== "sent") return;
    if (!leadTracked.current) {
      leadTracked.current = true;
      trackLeadSubmitted(place);
    }
    try {
      sessionStorage.setItem(LEAD_FLAG, "1");
    } catch {
      // Storage blocked: the thank-you page still shows, it just can't count the lead
    }
    router.push("/thanks");
  }, [state, router, place]);

  // After a failed submit, move focus to the first field with a problem
  useEffect(() => {
    if (state.status !== "invalid") return;
    const first = Object.keys(state.errors)[0];
    formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
  }, [state]);

  const check = (name: FieldName, value: string) => {
    const rule = { name: nameError, phone: phoneError, email: emailError }[
      name as "name" | "phone" | "email"
    ];
    if (!rule) return;
    setTouched((prev) => ({ ...prev, [name]: rule(value.trim()) }));
  };

  const onBlur = (event: FocusEvent<HTMLInputElement>) => {
    const { name, value } = event.currentTarget;
    if (value.trim() || name !== "email") check(name as FieldName, value);
  };

  const set = (name: keyof typeof values, value: string) => {
    setValues((prev) => ({ ...prev, [name]: value }));
    // Clear a message as soon as the field is fixed
    if (errors[name]) {
      const rule = { name: nameError, phone: phoneError, email: emailError }[
        name as "name" | "phone" | "email"
      ];
      const stillWrong = rule ? rule(value.trim()) : value ? undefined : errors[name];
      setTouched((prev) => ({ ...prev, [name]: stillWrong }));
    }
  };

  // Check everything before sending, so a missed field is flagged instantly
  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    const found: FieldErrors = {
      name: nameError(values.name.trim()),
      phone: phoneError(values.phone.trim()),
      email: emailError(values.email.trim()),
      insurance: compact || values.insurance ? undefined : "Please choose one.",
      consent: consent ? undefined : CONSENT_ERROR,
    };
    const first = (Object.keys(found) as FieldName[]).find((key) => found[key]);
    if (!first) return;
    event.preventDefault();
    setTouched(found);
    formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
  };

  const describedBy = (name: FieldName, hint?: string) =>
    cn(hint && id(hint), errors[name] && id(`${name}-error`)) || undefined;

  return (
    <form
      ref={formRef}
      action={action}
      onSubmit={onSubmit}
      onFocusCapture={onFirstInteraction}
      onInputCapture={onFirstInteraction}
      noValidate
      className={cn("grid", compact ? "gap-4 [--field-h:3.25rem]" : "gap-5 [--field-h:3.5rem]")}
      aria-describedby={noteId}
    >
      <div>
        <label htmlFor={id("name")} className="sr-only">
          Your name
        </label>
        <input
          id={id("name")}
          name="name"
          type="text"
          autoComplete="name"
          placeholder="Your name"
          autoCapitalize="words"
          enterKeyHint="next"
          maxLength={fieldLimits.name}
          required
          value={values.name}
          onChange={(e) => set("name", e.target.value)}
          onBlur={onBlur}
          aria-invalid={Boolean(errors.name)}
          aria-describedby={describedBy("name")}
          className={inputClass}
        />
        <FieldError id={id("name-error")} message={errors.name} />
      </div>

      <div>
        <label htmlFor={id("phone")} className="sr-only">
          Mobile phone
        </label>
        <input
          id={id("phone")}
          name="phone"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          placeholder="Mobile phone"
          enterKeyHint="next"
          maxLength={fieldLimits.phone}
          required
          value={values.phone}
          onChange={(e) => set("phone", e.target.value)}
          onBlur={onBlur}
          aria-invalid={Boolean(errors.phone)}
          aria-describedby={describedBy("phone")}
          className={inputClass}
        />
        <FieldError id={id("phone-error")} message={errors.phone} />
      </div>

      <div>
        <label htmlFor={id("email")} className="sr-only">
          Email (optional)
        </label>
        <input
          id={id("email")}
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          placeholder="Email (optional)"
          autoCapitalize="off"
          spellCheck={false}
          enterKeyHint="next"
          maxLength={fieldLimits.email}
          value={values.email}
          onChange={(e) => set("email", e.target.value)}
          onBlur={onBlur}
          aria-invalid={Boolean(errors.email)}
          aria-describedby={describedBy("email")}
          className={inputClass}
        />
        <FieldError id={id("email-error")} message={errors.email} />
      </div>

      {/* Insurance question: full form only. The short form (hero, pop-up) dropped it on
          11 Dec (client request); the eligibility line under its button says who the $99 is for. */}
      {!compact && (
        <fieldset aria-describedby={describedBy("insurance")}>
          <legend className="mb-2 font-semibold text-ink">Do you have dental insurance?</legend>

          <div className="grid gap-2.5">
            {insuranceOptions.map((option) => (
              <label
                key={option.value}
                className="flex min-h-14 cursor-pointer items-center gap-3 rounded-[0.875rem] border border-line bg-canvas px-4 py-3 transition-colors hover:border-gray-200 has-[:checked]:border-primary has-[:checked]:bg-accent-50 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ring"
              >
                <input
                  type="radio"
                  name="insurance"
                  value={option.value}
                  checked={values.insurance === option.value}
                  onChange={(e) => set("insurance", e.target.value)}
                  className="size-5 shrink-0 accent-[var(--color-primary)] focus:outline-none"
                />
                <span className="grid">
                  <span className="font-semibold text-ink">{option.label}</span>
                  {option.hint && <span className="type-small">{option.hint}</span>}
                </span>
              </label>
            ))}
          </div>
          <FieldError id={id("insurance-error")} message={errors.insurance} />
        </fieldset>
      )}

      {!compact && (
        <fieldset>
          <legend className="mb-2 font-semibold text-ink">
            Best time to call <span className="font-normal text-muted">(optional)</span>
          </legend>
          <div className="grid grid-cols-3 gap-2">
            {timeOptions.map((option) => (
              <label
                key={option.value}
                className="flex min-h-12 cursor-pointer items-center justify-center rounded-[0.875rem] border border-line bg-canvas px-2 text-center font-medium text-ink transition-colors hover:border-gray-200 has-[:checked]:border-primary has-[:checked]:bg-primary has-[:checked]:text-on-primary has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ring"
              >
                <input
                  type="radio"
                  name="time"
                  value={option.value}
                  checked={values.time === option.value}
                  onChange={(e) => set("time", e.target.value)}
                  className="sr-only"
                />
                {option.label}
              </label>
            ))}
          </div>
        </fieldset>
      )}

      {/* Honeypot: hidden from people and screen readers; bots fill it in */}
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor={id("company")}>Company</label>
        <input id={id("company")} name="company" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      {/* Ad click: 5 UTM fields + gclid / gbraid / wbraid. Only to the practice inbox. */}
      <AttributionFields />

      {/* Privacy policy + terms consent: required, never pre-ticked */}
      <div>
        <label className="flex cursor-pointer items-start gap-3 text-copy">
          <input
            type="checkbox"
            name="consent"
            value="yes"
            required
            checked={consent}
            onChange={(e) => {
              setConsent(e.currentTarget.checked);
              if (e.currentTarget.checked && errors.consent)
                setTouched((prev) => ({ ...prev, consent: undefined }));
            }}
            aria-invalid={Boolean(errors.consent)}
            aria-describedby={describedBy("consent")}
            className="mt-0.5 size-5 shrink-0 cursor-pointer rounded accent-primary"
          />
          <span className="leading-snug">
            I agree to the{" "}
            <a href={practice.links.privacy} target="_blank" rel="noopener" className="link">
              Privacy Policy
            </a>{" "}
            and{" "}
            <a href="/terms" target="_blank" className="link">
              Terms &amp; Conditions
            </a>
            .
          </span>
        </label>
        <FieldError id={id("consent-error")} message={errors.consent} />
      </div>

      {state.status === "error" && (
        <p
          role="alert"
          className="rounded-[0.875rem] border border-danger/30 bg-danger/5 p-4 text-copy"
        >
          {state.message}{" "}
          <a
            href={practice.links.call}
            data-track="call_click"
            data-track-place="form-error"
            className="font-semibold link"
          >
            Call {practice.phone.display}
          </a>
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="inline-flex min-h-[calc(var(--field-h)+0.25rem)] w-full items-center justify-center gap-2 rounded-btn bg-primary px-6 text-lead font-semibold text-on-primary transition-colors hover:bg-primary-hover disabled:opacity-70 [&_svg]:size-5"
      >
        {pending ? (
          <>
            <LoaderCircle aria-hidden className="animate-spin motion-reduce:animate-none" />{" "}
            Sending…
          </>
        ) : (
          <>
            {values.insurance === "ppo" || values.insurance === "unsure"
              ? "Request my visit"
              : OFFER.cta}{" "}
            <ArrowRight aria-hidden />
          </>
        )}
      </button>
      <p className="-mt-2 text-center type-small">
        {compact && (
          <>
            {OFFER.eligibility}
            <br />
          </>
        )}
        No payment online. We call you to pick a day and time.
      </p>
      <p aria-live="polite" className="sr-only">
        {pending ? "Sending your request" : ""}
      </p>
    </form>
  );
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-1.5 flex items-center gap-1.5 text-small font-medium text-danger">
      {message}
    </p>
  );
}
