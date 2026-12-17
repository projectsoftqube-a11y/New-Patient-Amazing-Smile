import type { Metadata } from "next";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Page not found",
  // Don't inherit the layout's canonical "/": a 404 must not claim to be the home page.
  alternates: { canonical: null },
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <section className="section">
      <div className="container-narrow text-center">
        <p className="type-eyebrow">404</p>
        <h1 className="mt-3 type-h1">This page has moved or no longer exists</h1>
        <p className="mx-auto mt-5 type-lead">Use the menu above, or go back to the home page.</p>
        <Button href="/" className="mt-10">
          Back to home
        </Button>
      </div>
    </section>
  );
}
