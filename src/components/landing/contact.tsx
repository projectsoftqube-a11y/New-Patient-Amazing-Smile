import { MapPin, MessageSquare, Phone } from "lucide-react";
import { contact } from "@/config/landing";
import { practice } from "@/config/site";

/**
 * CONVERT (low commitment). The form lives in the hero (and the pop-up), as on the Hampton
 * page; this section is for people who would rather call or text, and answers "when are you
 * open?" and "where are you?". Desktop: heading and buttons left, hours and address right.
 */
export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="bg-surface section">
      <div className="container-site grid grid-cols-12 items-center gap-x-grid gap-y-8">
        <div className="col-span-5 max-bp992:col-span-12">
          <h2 id="contact-title" className="type-h2 text-balance">
            {contact.title}
          </h2>
          <p className="mt-4 type-lead max-w-[32rem]">
            {contact.lead}{" "}
            <a
              href={practice.links.text}
              data-track="text_click"
              data-track-place="contact-lead"
              className="font-semibold whitespace-nowrap link"
            >
              {practice.phone.display}
            </a>
            .
          </p>
          <div className="mt-7 grid max-w-[28rem] grid-cols-2 gap-3 max-bp390:grid-cols-1">
            <a
              href={practice.links.call}
              data-track="call_click"
              data-track-place="contact"
              className="inline-flex min-h-14 items-center justify-center gap-2 rounded-btn bg-primary px-5 font-semibold text-on-primary transition-colors hover:bg-primary-hover [&_svg]:size-4.5"
            >
              <Phone aria-hidden /> Call us
            </a>
            <a
              href={practice.links.text}
              data-track="text_click"
              data-track-place="contact"
              className="inline-flex min-h-14 items-center justify-center gap-2 rounded-btn border border-line bg-canvas px-5 font-semibold text-ink transition-colors hover:border-ink [&_svg]:size-4.5"
            >
              <MessageSquare aria-hidden /> Text us
            </a>
          </div>
        </div>

        <div className="col-[7/span_6] grid grid-cols-2 gap-x-10 gap-y-6 rounded-[1.25rem] border border-line bg-canvas p-[clamp(1.25rem,0.8rem+1.6vw,2.25rem)] max-bp1200:grid-cols-1 max-bp992:col-span-12">
          <div>
            <h3 className="text-small font-semibold tracking-[0.08em] text-muted uppercase">
              Office hours
            </h3>
            <table className="mt-2 w-full text-body">
              <caption className="sr-only">Office hours</caption>
              <tbody>
                {practice.hours.map((row) => (
                  <tr key={row.label} className="border-b border-line last:border-0">
                    <th scope="row" className="py-2 pr-4 text-left font-normal text-copy">
                      {row.label}
                    </th>
                    <td className="py-2 text-right font-semibold whitespace-nowrap text-ink tabular-nums">
                      {row.value}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div>
            <h3 className="text-small font-semibold tracking-[0.08em] text-muted uppercase">
              Find us
            </h3>
            <address className="mt-3 flex gap-3 text-copy not-italic [&_svg]:mt-1 [&_svg]:size-4.5 [&_svg]:shrink-0 [&_svg]:text-link">
              <MapPin aria-hidden />
              <span>
                {practice.address.street}
                <br />
                {practice.address.city}, {practice.address.region} {practice.address.postalCode}
                <br />
                <a
                  href={practice.links.directions}
                  target="_blank"
                  rel="noopener"
                  data-track="directions_click"
                  data-track-place="contact"
                  className="mt-1 inline-flex min-h-11 items-center font-semibold link"
                >
                  Get directions<span className="sr-only"> (opens Google Maps)</span>
                </a>
              </span>
            </address>
          </div>
        </div>
      </div>
    </section>
  );
}
