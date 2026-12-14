/** First focusable element: lets keyboard and screen-reader users jump past the header. */
export function SkipLink() {
  return (
    <a
      href="#main"
      className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-100 focus:rounded-btn focus:bg-ink focus:px-5 focus:py-3 focus:text-canvas"
    >
      Skip to main content
    </a>
  );
}
