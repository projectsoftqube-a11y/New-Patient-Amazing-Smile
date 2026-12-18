"use client";

import { useEffect, useRef } from "react";
import { Lock, X } from "lucide-react";
import { booking } from "@/config/landing";
import { OFFER } from "@/config/offer";
import { practice } from "@/config/site";
import { LeadForm } from "./lead-form";

/**
 * Pop-up request form. Any link with `data-request-modal` (the "Request my $99 visit"
 * buttons) opens it instead of scrolling to #book. Built on the native <dialog>:
 * - showModal() gives the focus trap, Esc to close, an inert page behind and focus back on
 *   the button afterwards, with no extra library.
 * - Progressive enhancement: the buttons stay real links to #book, so without JavaScript
 *   they still jump to the full form.
 * - A click on the dimmed backdrop closes it. The page behind can't scroll while it is open
 *   (globals.css, html:has(dialog[open])), and Lenis ignores events inside it.
 * The listener runs in the capture phase, so the smooth-scroll anchor handler never sees
 * these clicks; click tracking (also capture) still records cta_click.
 */
export function RequestModal() {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey) return;
      const trigger = (event.target as Element | null)?.closest?.("[data-request-modal]");
      const dialog = dialogRef.current;
      if (!trigger || !dialog || typeof dialog.showModal !== "function") return;
      event.preventDefault();
      if (!dialog.open) dialog.showModal();
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);

  const close = () => dialogRef.current?.close();

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="request-title"
      aria-describedby="request-intro"
      onClick={(event) => {
        // Only the backdrop is the dialog itself: the card inside has its own box
        if (event.target === event.currentTarget) close();
      }}
      className="m-auto max-h-[calc(100dvh-1.5rem)] w-[min(30rem,calc(100%-1.5rem))] overflow-y-auto overscroll-contain rounded-[1.5rem] bg-canvas p-0 text-copy shadow-[0_30px_80px_-20px_rgb(14_24_56/0.45)] transition-[opacity,translate] duration-200 ease-out backdrop:bg-brand-950/60 starting:open:translate-y-4 starting:open:opacity-0"
    >
      <div className="p-[clamp(1.25rem,0.9rem+1.2vw,2rem)]">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="type-eyebrow">New patients</p>
            <h2 id="request-title" className="mt-1.5 type-h4 text-balance">
              {booking.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={close}
            aria-label="Close"
            className="-mt-1 -mr-2 inline-flex size-11 shrink-0 items-center justify-center rounded-full text-muted transition-colors hover:bg-surface hover:text-ink [&_svg]:size-5"
          >
            <X aria-hidden />
          </button>
        </div>
        <p id="request-intro" className="mt-2 mb-5 type-body">
          {OFFER.includesShort}. We’ll call you to pick a time.
        </p>

        <LeadForm variant="compact" noteId="request-note" place="popup" />

        <p
          id="request-note"
          className="mt-4 flex gap-2 type-small [&_svg]:mt-0.5 [&_svg]:size-4 [&_svg]:shrink-0"
        >
          <Lock aria-hidden />
          <span>
            {booking.privacy}{" "}
            <a href={practice.links.privacy} target="_blank" rel="noopener" className="link">
              Privacy policy
            </a>
          </span>
        </p>
      </div>
    </dialog>
  );
}
