import { pageMetadata } from "@/lib/metadata";
import { Button } from "@/components/ui/button";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";

export const metadata = pageMetadata({
  title: "Styleguide",
  description: "Design tokens, type scale, buttons and section tones for this site.",
  path: "/styleguide",
  noindex: true,
});

const steps = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950];
const roles = [
  "canvas",
  "surface",
  "surface-2",
  "ink",
  "copy",
  "muted",
  "line",
  "primary",
  "primary-hover",
  "on-primary",
  "link",
  "eyebrow",
  "ring",
];
const type = [
  ["type-display", "Display: hero statements"],
  ["type-h1", "Heading 1: page title"],
  ["type-h2", "Heading 2: section title"],
  ["type-h3", "Heading 3: sub-section"],
  ["type-h4", "Heading 4: card title"],
  ["type-lead", "Lead: the intro paragraph under a heading, a little larger than body."],
  ["type-body", "Body: paragraphs. Fluid 16px on phones to 18px at 1920, line-height 1.65."],
  ["type-small", "Small: meta text, captions and footnotes."],
  ["type-eyebrow", "Eyebrow label"],
] as const;

function Swatch({ name }: { name: string }) {
  return (
    <div className="flex flex-col gap-2">
      <div
        className="h-14 rounded-lg border border-line"
        style={{ background: `var(--color-${name})` }}
      />
      <code className="text-caption text-muted">{name}</code>
    </div>
  );
}

/** Living reference for every token and pattern. Not indexed (robots + noindex). */
export default function StyleguidePage() {
  return (
    <>
      <Section>
        <SectionHeading
          as="h1"
          eyebrow="Styleguide"
          title="Design system"
          intro="Every token here comes from src/app/globals.css. Change it there and the whole site follows."
        />
      </Section>

      <Section tone="surface" spacing="sm">
        <h2 className="type-h3">Colour</h2>
        {["brand", "gray"].map((scale) => (
          <div key={scale} className="mt-8">
            <p className="type-eyebrow">{scale}</p>
            <div className="mt-3 grid grid-cols-11 gap-3 max-bp992:grid-cols-6 max-bp481:grid-cols-4">
              {steps.map((s) => (
                <Swatch key={s} name={`${scale}-${s}`} />
              ))}
            </div>
          </div>
        ))}
        <div className="mt-8">
          <p className="type-eyebrow">Semantic roles (use these in components)</p>
          <div className="mt-3 grid grid-cols-7 gap-3 max-bp992:grid-cols-4 max-bp481:grid-cols-2">
            {roles.map((r) => (
              <Swatch key={r} name={r} />
            ))}
          </div>
        </div>
      </Section>

      <Section spacing="sm">
        <h2 className="type-h3">Type scale (fluid 320 → 1920)</h2>
        <div className="mt-8 flex flex-col gap-6">
          {type.map(([cls, sample]) => (
            <div
              key={cls}
              className="grid grid-cols-[10rem_1fr] items-baseline gap-6 border-b border-line pb-6 max-bp768:grid-cols-1 max-bp768:gap-2"
            >
              <code className="text-caption text-muted">.{cls}</code>
              <p className={cls}>{sample}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="surface" spacing="sm">
        <h2 className="type-h3">Buttons</h2>
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <Button>Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="link">Link</Button>
        </div>
        <div className="mt-6 flex flex-wrap items-center gap-4">
          <Button size="sm">Small</Button>
          <Button size="md">Medium</Button>
          <Button size="lg">Large</Button>
        </div>
      </Section>

      {(["default", "surface", "dark", "brand"] as const).map((tone) => (
        <Section key={tone} tone={tone} spacing="sm">
          <p className="type-eyebrow">tone=&quot;{tone}&quot;</p>
          <h2 className="mt-3 type-h2">Section tone: {tone}</h2>
          <p className="mt-4 type-lead">
            Semantic colours flip automatically inside the tone, with{" "}
            <a href="#" className="link">
              a link
            </a>
            .
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Button>Primary action</Button>
            <Button variant="outline">Secondary</Button>
          </div>
          <div className="mt-8 grid grid-cols-3 gap-grid max-bp768:grid-cols-1">
            {[1, 2, 3].map((n) => (
              <div key={n} className="card p-6">
                <h3 className="type-h4">Card {n}</h3>
                <p className="mt-2 type-body">Cards use canvas, line and shadow tokens.</p>
              </div>
            ))}
          </div>
        </Section>
      ))}

      <Section spacing="sm">
        <h2 className="type-h3">Rich text (.prose-site)</h2>
        <div className="prose-site mt-8">
          <p>
            Body copy with <strong>strong text</strong> and <a href="#">an inline link</a>. Use this
            wrapper for CMS, markdown and legal pages.
          </p>
          <h2>Second-level heading</h2>
          <ul>
            <li>Lists get markers and spacing</li>
            <li>Line length is capped at 70 characters</li>
          </ul>
          <blockquote>Quotes get a brand rule.</blockquote>
        </div>
      </Section>
    </>
  );
}
