/**
 * Site-wide facts in ONE place. Header, footer, metadata, schema and the landing page
 * all read from here, so the practice name, phone and hours are never typed twice.
 * Values match the main site (Amazing-Smiles-Main-Website/src/content/site.ts) and must
 * stay identical to the Google Business Profile. Change both sites together.
 */
export type NavItem = { label: string; href: string };

export type SiteConfig = {
  name: string;
  /** Default <title> (50–60 characters). */
  title: string;
  /** Default meta description (140–160 characters). */
  description: string;
  /** Production origin, no trailing slash. */
  url: string;
  /** Main website, for links that leave the landing page (privacy policy, full site). */
  mainSiteUrl: string;
  /**
   * true: the landing page (/) is indexed and listed in sitemap.xml (client request,
   * 17 Dec 2026). false: every page is noindex. /terms, /thanks and /styleguide are
   * always noindex either way.
   */
  indexable: boolean;
  lang: string;
  locale: string;
  contact: { phone?: string; email?: string; address?: string };
  socials: NavItem[];
  nav: NavItem[];
  cta: NavItem;
  /** Static routes for sitemap.xml (indexable pages only). */
  routes: string[];
};

export const site: SiteConfig = {
  name: "Amazing Smiles By Design",
  title: "$99 New Patient Visit in Bensalem, PA",
  description:
    "New patients without insurance: exam, X-rays and cleaning for $99 with Dr. Keyur Dudhat in Bensalem, PA. Rated 4.8 on Google. Call or text (215) 639-5331.",
  // `||`, not `??`: a blank NEXT_PUBLIC_SITE_URL= line loads as "" and would break new URL().
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://newpatients.amazingsmilesbydesign.com",
  mainSiteUrl: "https://www.amazingsmilesbydesign.com",
  indexable: true,
  lang: "en",
  locale: "en_US",
  contact: {
    phone: "(215) 639-5331",
    email: "info@amazingsmilesbydesign.com",
    address: "3101 Bristol Road, Suite 1, Bensalem, PA 19020",
  },
  socials: [],
  nav: [],
  cta: { label: "Request my $99 visit", href: "#book" },
  routes: ["/"],
};

/** Phone, text and map links. tel/sms use E.164 so they work in every in-app browser. */
export const practice = {
  dentist: "Dr. Keyur Dudhat",
  phone: { display: "(215) 639-5331", e164: "+12156395331" },
  address: {
    street: "3101 Bristol Road, Suite 1",
    city: "Bensalem",
    region: "PA",
    postalCode: "19020",
  },
  links: {
    call: "tel:+12156395331",
    text: "sms:+12156395331",
    directions:
      "https://www.google.com/maps/dir/?api=1&destination=3101+Bristol+Road+Suite+1+Bensalem+PA+19020",
    googleListing: "https://www.google.com/maps/place/?q=place_id:ChIJzZkTohhNwYkRwJ2tUx9cZ98",
    privacy: "https://www.amazingsmilesbydesign.com/privacy-policy/",
  },
  /**
   * The practice's Google rating, as on its Google listing. Confirmed by the team on
   * 3 Nov 2026 (main site). Re-check before launch and update both values together.
   */
  googleRating: { rating: 4.8, count: 223, checked: "November 2026" },
  /** As shown on the page: Friday to Sunday share one "Closed" row. */
  hours: [
    { label: "Monday", value: "8 am to 6 pm" },
    { label: "Tuesday", value: "8 am to 5 pm" },
    { label: "Wednesday", value: "8 am to 6 pm" },
    { label: "Thursday", value: "8 am to 2 pm" },
    { label: "Friday to Sunday", value: "Closed" },
  ],
} as const;
