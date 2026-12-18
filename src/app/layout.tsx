import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { SkipLink } from "@/components/layout/skip-link";
import { TrackClicks } from "@/components/landing/track-clicks";
import { SmoothScroll } from "@/components/providers/smooth-scroll";
import { site } from "@/config/site";
import { fontVariables } from "@/lib/fonts";
import "./globals.css";

/**
 * Ad landing page: Lenis smooth scroll (lazy-loaded, see SmoothScroll), no Motion provider and no JSON-LD (the main
 * site owns the practice's structured data). Indexing follows site.indexable; pages that set
 * noindex themselves (/terms, /thanks, /styleguide, 404) stay out of Google regardless.
 *
 * Tracking: one Google Tag Manager container, the same one the main site uses. GA4 and
 * Microsoft Clarity load through it, so the code never adds gtag.js, a G- ID or a Clarity
 * script (that would double-count). afterInteractive: early enough to catch fast bounces on
 * a paid landing page, without delaying the LCP the way beforeInteractive would.
 * (Developer handoff, 18 Dec 2026.)
 */
const GTM_ID = "GTM-W726RFKJ";
export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s | ${site.name}` },
  description: site.description,
  applicationName: site.name,
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: site.locale,
    url: "/",
    title: site.title,
    description: site.description,
  },
  twitter: { card: "summary_large_image" },
  alternates: { canonical: "/" },
  robots: site.indexable
    ? { index: true, follow: true, "max-image-preview": "large" }
    : { index: false, follow: false },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#182752",
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang={site.lang} className={fontVariables}>
      <body>
        {/* Google Tag Manager (noscript): must be the first element inside <body> */}
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        <Script id="gtm-base" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${GTM_ID}');`}
        </Script>
        {/* End Google Tag Manager */}
        <SkipLink />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <TrackClicks />
        <SmoothScroll />
      </body>
    </html>
  );
}
