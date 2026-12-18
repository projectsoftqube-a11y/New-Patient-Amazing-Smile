"use server";

import { headers } from "next/headers";
import nodemailer from "nodemailer";
import { OFFER } from "@/config/offer";
import { practice, site } from "@/config/site";
import { describeAdSource, describeClickId } from "./ad-source";
import { buildLeadEmail } from "./lead-email";
import { validateLead, type LeadState } from "./lead-validation";

/**
 * New-patient request handler. A public endpoint, so every field is validated here and
 * nothing from the request is trusted. Delivery is SMTP over TLS, configured only through
 * environment variables (see .env.example), the same setup as the main site. Until they are
 * set, the form tells visitors to call or text instead. Nothing from a submission is logged
 * or sent to any analytics or ad platform.
 */

const fallback = `Please call or text ${practice.phone.display} and our team will help you book.`;

// Per-instance limit: 5 requests per IP in 10 minutes. Serverless instances don't share
// memory, so this only slows down simple floods; the honeypot does the rest.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const recent = new Map<string, number[]>();

function rateLimited(ip: string) {
  const now = Date.now();
  const hits = (recent.get(ip) ?? []).filter((time) => now - time < WINDOW_MS);
  hits.push(now);
  recent.set(ip, hits);
  if (recent.size > 5000) recent.clear();
  return hits.length > MAX_PER_WINDOW;
}

export async function submitLead(_prev: LeadState, data: FormData): Promise<LeadState> {
  // Honeypot: real visitors never see or fill this field.
  if (String(data.get("company") ?? "").trim() !== "") return { status: "sent" };

  const { errors, fields, insurance } = validateLead(data);
  if (Object.keys(errors).length) return { status: "invalid", errors };

  const requestHeaders = await headers();
  const ip = (requestHeaders.get("x-forwarded-for") ?? "").split(",")[0].trim() || "unknown";
  if (rateLimited(ip)) {
    return { status: "error", message: `Too many requests in a short time. ${fallback}` };
  }

  const {
    SMTP_HOST,
    SMTP_PORT,
    SMTP_USER,
    SMTP_PASS,
    SMTP_SECURE,
    FORM_TO_EMAIL,
    FORM_FROM_EMAIL,
  } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
    return { status: "error", message: `Online requests aren’t available right now. ${fallback}` };
  }

  // The raw Google Ads click ID is kept so the agency can upload offline conversions
  const clickId = describeClickId(data);
  const { subject, text, html } = buildLeadEmail({
    fields: [
      ...fields,
      ["Came from", describeAdSource(data)],
      ...(clickId ? [["Google Ads click ID", clickId] as [string, string]] : []),
    ],
    offerName: OFFER.name,
    // The short form doesn't ask about insurance: those visitors came for the $99 offer
    wantsOffer: insurance === "none" || insurance === undefined,
  });
  const email = fields.find(([label]) => label === "Email")?.[1];

  try {
    const transport = nodemailer.createTransport({
      host: SMTP_HOST,
      port: Number(SMTP_PORT ?? 587),
      secure: SMTP_SECURE === "true",
      requireTLS: SMTP_SECURE !== "true",
      auth: { user: SMTP_USER, pass: SMTP_PASS },
    });
    await transport.sendMail({
      from: { name: `${site.name} offer page`, address: FORM_FROM_EMAIL || SMTP_USER },
      to: FORM_TO_EMAIL || site.contact.email,
      replyTo: email && email !== "Not given" ? email : undefined,
      subject,
      text,
      html,
    });
    return { status: "sent" };
  } catch {
    return { status: "error", message: `Your request couldn’t be sent. ${fallback}` };
  }
}
