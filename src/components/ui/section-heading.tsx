import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  /** Heading level for document structure; visual size stays type-h2. */
  as?: "h1" | "h2" | "h3";
  align?: "start" | "center";
  className?: string;
};

/** Eyebrow + heading + intro, the most repeated block on marketing pages. */
export function SectionHeading({
  eyebrow,
  title,
  intro,
  as: Tag = "h2",
  align = "start",
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center", className)}>
      {eyebrow && <p className="type-eyebrow">{eyebrow}</p>}
      <Tag className={cn("type-h2", eyebrow && "mt-3")}>{title}</Tag>
      {intro && <p className={cn("mt-5 type-lead", align === "center" && "mx-auto")}>{intro}</p>}
    </div>
  );
}
