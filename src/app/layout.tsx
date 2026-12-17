import type { Metadata, Viewport } from "next";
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
 */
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
