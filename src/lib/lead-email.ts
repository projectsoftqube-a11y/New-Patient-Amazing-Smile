/**
 * The email the practice receives for each request: HTML laid out for Outlook (tables,
 * inline styles, system fonts, no images) plus the same details as plain text. Every value
 * from the form is escaped. Adapted from the main site's appointment-email.ts so both
 * inboxes look the same; the badge says it came from the ad landing page.
 */

import { site } from "@/config/site";

type Field = [label: string, value: string];

const esc = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

const formatSent = (date: Date) =>
  `${new Intl.DateTimeFormat("en-US", { timeZone: "America/New_York", weekday: "long", month: "long", day: "numeric", year: "numeric" }).format(date)} at ${new Intl.DateTimeFormat("en-US", { timeZone: "America/New_York", hour: "numeric", minute: "2-digit", timeZoneName: "short" }).format(date)}`;

const telHref = (phone: string) => {
  const digits = phone.replace(/\D/g, "");
  return `tel:${digits.length === 10 ? `+1${digits}` : `+${digits}`}`;
};

const FONT = "Arial, Helvetica, sans-serif";
const SERIF = "Georgia, 'Times New Roman', serif";

export function buildLeadEmail({
  fields,
  offerName,
  wantsOffer,
  sentAt = new Date(),
}: {
  fields: Field[];
  offerName: string;
  /** true when the visitor chose "No insurance": they're asking for the special */
  wantsOffer: boolean;
  sentAt?: Date;
}) {
  const get = (label: string) => fields.find(([key]) => key === label)?.[1] ?? "";
  const name = get("Name");
  const firstName = name.split(" ")[0] || name;
  const phone = get("Phone");
  const sent = formatSent(sentAt);
  const title = wantsOffer ? `${offerName} request` : "New patient request";
  const subject = `${title}: ${name}`;
  const preheader = [name, phone, get("Dental insurance"), get("Best time to call")]
    .filter(Boolean)
    .join(" · ");

  const text = [
    `New patient request from the ${offerName} landing page (Meta ads).`,
    `Sent ${sent}.`,
    "",
    ...fields.map(([label, value]) => `${label}: ${value}`),
    "",
    `Call ${firstName} at ${phone} to book the visit.`,
  ].join("\n");

  const rows = fields
    .map(([label, value], index) => {
      const border = index === 0 ? "" : "border-top:1px solid #e1e7ee;";
      let shown = esc(value);
      if (label === "Phone")
        shown = `<a href="${esc(telHref(value))}" style="color:#2c6a9a;text-decoration:none;font-weight:bold;">${esc(value)}</a>`;
      if (label === "Email" && value !== "Not given")
        shown = `<a href="mailto:${esc(value)}" style="color:#2c6a9a;text-decoration:none;font-weight:bold;">${esc(value)}</a>`;
      const muted = value === "Not given";
      return `<tr>
              <td valign="top" width="38%" style="${border}padding:12px 12px 12px 0;font-family:${FONT};font-size:13px;line-height:20px;color:#4f5a6e;">${esc(label)}</td>
              <td valign="top" style="${border}padding:12px 0;word-break:break-word;overflow-wrap:anywhere;font-family:${FONT};font-size:15px;line-height:22px;color:${muted ? "#8a94a6" : "#1f2a44"};">${shown}</td>
            </tr>`;
    })
    .join("");

  const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light">
<title>${esc(subject)}</title>
</head>
<body style="margin:0;padding:0;background:#f3f6f9;">
  <div style="display:none;max-height:0;overflow:hidden;opacity:0;color:#f3f6f9;">${esc(preheader)}</div>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#f3f6f9" style="background:#f3f6f9;">
    <tr>
      <td align="center" style="padding:28px 12px;">
        <table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:600px;">
          <tr>
            <td style="padding:0 4px 14px;font-family:${SERIF};font-size:20px;line-height:26px;color:#182752;font-weight:bold;">
              Amazing Smiles<span style="font-weight:normal;font-style:italic;color:#5a96c4;"> By Design</span>
            </td>
          </tr>
          <tr>
            <td bgcolor="#ffffff" style="background:#ffffff;border:1px solid #e1e7ee;border-radius:14px;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td bgcolor="#182752" style="background:#182752;padding:26px 32px 24px;border-radius:13px 13px 0 0;">
                    <div style="font-family:${FONT};font-size:13px;line-height:16px;font-weight:bold;letter-spacing:1.5px;color:#c1deee;margin:0 0 8px;">FACEBOOK / INSTAGRAM AD</div>
                    <div style="font-family:${SERIF};font-size:26px;line-height:32px;font-weight:bold;color:#ffffff;margin:0 0 6px;">${esc(title)}</div>
                    <div style="font-family:${FONT};font-size:14px;line-height:20px;color:#c1deee;">From ${esc(name)} · ${esc(sent)}</div>
                  </td>
                </tr>
                <tr>
                  <td style="padding:22px 32px 6px;">
                    <table role="presentation" cellpadding="0" cellspacing="0" border="0">
                      <tr>
                        <td bgcolor="#182752" style="border-radius:999px;">
                          <a href="${esc(telHref(phone))}" style="display:inline-block;padding:11px 20px;font-family:${FONT};font-size:14px;font-weight:bold;line-height:18px;color:#ffffff;text-decoration:none;border-radius:999px;">Call ${esc(firstName)}</a>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
                <tr>
                  <td style="padding:6px 32px 10px;">
                    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                      ${rows}
                    </table>
                  </td>
                </tr>
                <tr>
                  <td style="padding:14px 32px 28px;font-family:${FONT};font-size:13px;line-height:20px;color:#4f5a6e;">
                    ${wantsOffer ? `${esc(firstName)} chose "No insurance", so the ${esc(offerName)} applies.` : `${esc(firstName)} has insurance or isn't sure: check their plan when you call. The ${esc(offerName)} is for patients without insurance.`}
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td style="padding:16px 8px 0;font-family:${FONT};font-size:13px;line-height:18px;color:#8a94a6;text-align:center;">
              Sent by the request form on ${esc(new URL(site.url).host)}.
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;

  return { subject, text, html };
}
