# Amazing Smiles By Design

Next.js website scaffolded with **kavan-setup-nextjs** on 2026.

## Commands

| Command                       | What it does                                              |
| ----------------------------- | --------------------------------------------------------- |
| `npm run dev`                 | Dev server on http://localhost:3000                       |
| `npm run build` / `npm start` | Production build / serve it                               |
| `npm run check`               | Lint + typecheck + format check (run before every commit) |
| `npm run format`              | Format everything with Prettier (sorts Tailwind classes)  |
| `npm run lint:fix`            | Auto-fix lint issues                                      |

Open **/styleguide** to see every colour, type style, button and section tone.

## Stack (pinned exact versions)

| Package                     | Version |
| --------------------------- | ------- |
| @gsap/react                 | 2.1.2   |
| class-variance-authority    | 0.7.1   |
| clsx                        | 2.1.1   |
| gsap                        | 3.15.1  |
| lenis                       | 1.3.30  |
| lucide-react                | 1.89.0  |
| motion                      | 15.0.2  |
| next                        | 16.5.1  |
| react                       | 19.3.1  |
| react-dom                   | 19.3.1  |
| tailwind-merge              | 3.7.3   |
| @tailwindcss/turbopack      | 4.3.5   |
| @types/node                 | 24.19.4 |
| @types/react                | 19.3.3  |
| @types/react-dom            | 19.3.0  |
| babel-plugin-react-compiler | 1.0.0   |
| eslint                      | 10.16.0 |
| eslint-config-next          | 16.5.1  |
| prettier                    | 3.10.2  |
| prettier-plugin-tailwindcss | 0.8.1   |
| schema-dts                  | 2.1.0   |
| tailwindcss                 | 4.3.5   |
| typescript                  | 5.9.3   |

- **Next.js App Router** with React Compiler, Cache Components and Turbopack
- **Tailwind CSS v4** (CSS-first `@theme` tokens in `src/app/globals.css`)
- **GSAP** + `@gsap/react` (ScrollTrigger, SplitText, CustomEase registered in `src/lib/gsap.ts`)
- **Lenis** smooth scroll, driven by the GSAP ticker (`src/components/providers/smooth-scroll.tsx`)
- **Motion** (`motion/react`, LazyMotion `m.*` components)
- `clsx` + `tailwind-merge` (`cn()`), `class-variance-authority` (variants), `lucide-react` icons, `schema-dts` (typed JSON-LD)
- Fonts: Hanken Grotesk (body) and Gelasio (headings), self-hosted through `next/font`

## Design system

- Brand colour `#182752` produces `brand-50…950`, tinted `gray-50…950`, and WCAG-checked semantic roles (`canvas`, `surface`, `ink`, `copy`, `muted`, `line`, `primary`, `on-primary`, `link`, `eyebrow`).
- Fluid type scale (`text-display`, `text-h1`…`text-h6`, `text-lead`, `text-body`, `text-small`, `text-caption`, `text-label`) runs from 320 to 1920.
- Desktop-first breakpoints: `max-bp1800:` … `max-bp375:` (16 fixed breakpoints).
- Common classes: `container-site`, `section`, `type-*`, `card`, `link`, `link-reveal`, `prose-site`, `theme-dark`, `theme-brand`, `hit-area`, `no-scrollbar`.

Project rules for people and AI agents are in `AGENTS.md`.

## Before launch

- [ ] Real business details in `src/config/site.ts` (name, URL, contact, socials, nav, routes)
- [ ] Set `NEXT_PUBLIC_SITE_URL` in the hosting environment
- [ ] Favicon, logo and a 1200×630 `opengraph-image` in `src/app/`
- [ ] Organization schema type and details in `src/lib/schema.ts`
- [ ] Responsive audit (0 errors) and performance audit (budgets pass)
