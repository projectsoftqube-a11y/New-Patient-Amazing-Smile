import { Hanken_Grotesk, Gelasio } from "next/font/google";

/** Body font. Self-hosted by next/font (no Google request), swap + size-adjusted fallback. */
export const fontSans = Hanken_Grotesk({
  subsets: ["latin"],
  variable: "--font-sans-src",
  display: "swap",
});

/** Heading font. Only preloaded if used above the fold (it is: hero h1). */
export const fontDisplay = Gelasio({
  subsets: ["latin"],
  variable: "--font-display-src",
  display: "swap",
});

export const fontVariables = `${fontSans.variable} ${fontDisplay.variable}`;
