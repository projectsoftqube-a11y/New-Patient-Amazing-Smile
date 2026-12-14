import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

type Tone = "default" | "surface" | "dark" | "brand";

const tones: Record<Tone, string> = {
  default: "",
  surface: "bg-surface",
  dark: "theme-dark",
  brand: "theme-brand",
};

type SectionProps = ComponentProps<"section"> & {
  tone?: Tone;
  /** "sm" = tighter vertical padding for secondary bands. */
  spacing?: "default" | "sm" | "none";
  /** Wrap children in the site container (default true). */
  contained?: boolean;
};

/**
 * Page section with consistent fluid vertical rhythm and a colour tone.
 * Tones flip every semantic colour inside (ink, copy, line, primary…), so the
 * same components work on light, surface, dark and brand backgrounds.
 */
export function Section({
  tone = "default",
  spacing = "default",
  contained = true,
  className,
  children,
  ...props
}: SectionProps) {
  return (
    <section
      className={cn(
        "relative overflow-x-clip",
        spacing === "default" && "section",
        spacing === "sm" && "section-sm",
        tones[tone],
        className,
      )}
      {...props}
    >
      {contained ? <div className="container-site">{children}</div> : children}
    </section>
  );
}
