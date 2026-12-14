/**
 * Quiet background textures that add craft without the "AI glow" look. All static CSS/SVG
 * (painted once, zero animation cost). Put them inside a `relative isolate` section.
 */

/** Film/paper grain overlay. Use 0.04–0.08 on light, 0.06–0.12 on dark. */
export function Grain({
  opacity = 0.06,
  className = "",
}: {
  opacity?: number;
  className?: string;
}) {
  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute inset-0 -z-10 mix-blend-multiply ${className}`}
      style={{
        opacity,
        backgroundImage:
          "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
      }}
    />
  );
}

/** Dot grid (graph paper) that fades out toward the edges. */
export function DotGrid({
  gap = 22,
  className = "",
  fade = true,
}: {
  gap?: number;
  className?: string;
  fade?: boolean;
}) {
  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute inset-0 -z-10 text-line ${className}`}
      style={{
        backgroundImage: "radial-gradient(currentColor 1.1px, transparent 1.3px)",
        backgroundSize: `${gap}px ${gap}px`,
        ...(fade
          ? {
              WebkitMaskImage:
                "radial-gradient(ellipse 70% 60% at 50% 40%, var(--color-ink) 30%, transparent 75%)",
              maskImage:
                "radial-gradient(ellipse 70% 60% at 50% 40%, var(--color-ink) 30%, transparent 75%)",
            }
          : {}),
      }}
    />
  );
}

/** Blueprint line grid (architecture, engineering, technical services). */
export function LineGrid({ size = 64, className = "" }: { size?: number; className?: string }) {
  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute inset-0 -z-10 text-line ${className}`}
      style={{
        backgroundImage:
          "linear-gradient(currentColor 1px, transparent 1px), linear-gradient(90deg, currentColor 1px, transparent 1px)",
        backgroundSize: `${size}px ${size}px`,
        WebkitMaskImage: "linear-gradient(to bottom, var(--color-ink) 40%, transparent)",
        maskImage: "linear-gradient(to bottom, var(--color-ink) 40%, transparent)",
      }}
    />
  );
}

/** Diagonal hatching for small accent areas (cards, stamps, behind a number). */
export function Hatch({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute inset-0 text-current opacity-15 ${className}`}
      style={{
        backgroundImage:
          "repeating-linear-gradient(135deg, currentColor 0 1px, transparent 1px 9px)",
      }}
    />
  );
}
