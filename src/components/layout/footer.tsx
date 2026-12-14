import { OFFER } from "@/config/offer";
import { practice, site } from "@/config/site";
import { CurrentYear } from "./current-year";
import { Logo } from "./logo";

/**
 * Light ice footer, as on the main site (the logo only works on light backgrounds).
 * Landing-page footer: contact facts, offer terms and the legal links only. Extra bottom
 * padding on phones so the sticky action bar never covers it.
 */
export function Footer() {
  return (
    <footer className="border-t border-line bg-surface max-bp768:pb-24">
      <div className="container-site grid grid-cols-12 gap-x-grid gap-y-8 py-section-sm">
        <div className="col-span-5 max-bp992:col-span-12">
          <Logo className="h-14 max-bp768:h-12" />
          <address className="mt-5 type-body not-italic">
            {practice.address.street}
            <br />
            {practice.address.city}, {practice.address.region} {practice.address.postalCode}
            <br />
            <a
              href={practice.links.call}
              data-track="call_click"
              data-track-place="footer"
              className="inline-flex min-h-11 items-center font-semibold link"
            >
              {practice.phone.display}
            </a>
          </address>
        </div>

        <div className="col-span-3 max-bp992:col-span-6 max-bp576:col-span-12">
          <h2 className="type-eyebrow">Open</h2>
          <p className="mt-3 type-body">
            Monday to Thursday
            <br />
            Closed Friday to Sunday
          </p>
        </div>

        <div className="col-span-4 max-bp992:col-span-6 max-bp576:col-span-12">
          <h2 className="type-eyebrow">{OFFER.name} terms</h2>
          <p className="mt-3 type-small max-bp768:text-body">{OFFER.terms.join(" ")}</p>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="container-site flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-5 type-small">
          <p>
            © <CurrentYear /> {site.name}
          </p>
          <ul className="flex flex-wrap gap-x-6">
            <li>
              <a
                href={practice.links.privacy}
                target="_blank"
                rel="noopener"
                className="inline-flex min-h-11 items-center hover:text-ink"
              >
                Privacy policy
              </a>
            </li>
            <li>
              <a
                href={site.mainSiteUrl}
                target="_blank"
                rel="noopener"
                className="inline-flex min-h-11 items-center hover:text-ink"
              >
                Main website
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
