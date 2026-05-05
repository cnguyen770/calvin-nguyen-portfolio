# Calvin Nguyen — Portfolio

A personal portfolio built as a showcase of production-grade frontend engineering. Same site that lives at **[calvin-nguyen.vercel.app](https://calvin-nguyen.vercel.app)**.

Not a template. Every component, token, and animation choice is intentional.

---

## Stack

| Layer        | Choice                                              | Why                                                                |
| ------------ | --------------------------------------------------- | ------------------------------------------------------------------ |
| Framework    | **Next.js 15** (App Router)                         | SSR/SSG out of the box, file-system routing, metadata API          |
| Language     | **TypeScript** (strict mode)                        | Content layer is typed end-to-end — broken slugs don't compile     |
| Styling      | **Tailwind CSS v4**                                 | Design tokens via `@theme` in CSS, atomic utilities in JSX         |
| Animation    | **Motion** (`motion/react`)                         | Declarative scroll reveals, respects `prefers-reduced-motion`      |
| Theming      | **next-themes**                                     | `data-theme` attribute toggles CSS variables — zero re-render cost |
| Icons        | **lucide-react**                                    | Tree-shakeable, consistent stroke weight                           |
| Fonts        | **Fraunces / Manrope / JetBrains Mono** (Google)    | Loaded via `next/font` — self-hosted, zero layout shift            |
| Deployment   | **Vercel**                                          | Edge rendering for the OG image, preview branches on every push    |

---

## Architecture

```
portfolio/
├── app/                    # Next.js App Router
│   ├── layout.tsx          # Root layout — fonts, theme provider, metadata
│   ├── page.tsx            # Homepage composition
│   ├── globals.css         # Tailwind v4 @theme tokens + base styles
│   ├── opengraph-image.tsx # Dynamic OG image (edge runtime)
│   ├── sitemap.ts          # Sitemap generated from content
│   ├── robots.ts           # robots.txt generator
│   ├── not-found.tsx       # Custom 404
│   └── projects/[slug]/
│       └── page.tsx        # Dynamic case-study page (SSG via generateStaticParams)
│
├── components/             # Presentational components
│   ├── nav.tsx
│   ├── hero.tsx
│   ├── about.tsx
│   ├── experience.tsx
│   ├── projects-section.tsx
│   ├── project-card.tsx
│   ├── skills.tsx
│   ├── contact.tsx
│   ├── footer.tsx
│   ├── section-head.tsx    # Reusable numbered section header
│   ├── reveal.tsx          # Motion-powered scroll reveal wrapper
│   ├── status-pill.tsx     # Availability indicator with pulse
│   ├── theme-provider.tsx  # next-themes wrapper
│   ├── theme-toggle.tsx    # Sun/moon toggle
│   └── content-block.tsx   # Typed renderer for case-study content
│
├── content/                # Typed data layer (source of truth for text)
│   ├── site.ts             # Name, tagline, email, social links, nav items
│   ├── experience.ts       # Work history
│   ├── skills.ts           # Skill groups
│   └── projects.ts         # Projects + case-study content blocks
│
├── types/                  # Shared TypeScript types
│   └── index.ts
│
├── lib/
│   └── utils.ts            # cn() helper (clsx + tailwind-merge)
│
└── public/                 # Static assets (resume.pdf, favicon, etc.)
```

### Design decisions worth calling out

**Content and presentation are separated.** All prose, project data, and skills live in typed files under `/content`. Components read that data — they never hold it. To edit a project writeup, open `content/projects.ts`. To rename the site, open `content/site.ts`.

**Case-study content is structured, not markdown.** Each project exposes an array of typed `ContentBlock`s (`paragraph`, `heading`, `list`, `quote`, `metric`). The renderer (`components/content-block.tsx`) is a `switch` over the union — adding a new block type is three lines and the compiler will flag any project that needs updating.

**Theming is variable-driven.** `app/globals.css` defines every color as a CSS variable inside `@theme`. The light-theme override swaps that variable set on `html[data-theme="light"]`. Components reference `bg-bg`, `text-fg`, `border-border-soft` — no per-element conditional styling.

**Animations respect accessibility.** The `Reveal` wrapper calls `useReducedMotion()` from Motion. If the user has reduced-motion set, children render without animation. Global CSS also kills transitions in that case as a defense in depth.

**Static generation everywhere possible.** Case-study pages use `generateStaticParams` + `generateMetadata`, so each route is pre-rendered at build time with its own `<title>`, OG tags, and crawler hints.

**Edge-rendered social images.** `app/opengraph-image.tsx` generates the OG image via Satori at the edge. Sharing the link on LinkedIn or Twitter renders a branded image instead of a generic screenshot.

---

## Local development

```bash
# Requirements: Node.js 20+
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run lint         # ESLint (flat config, Next rules)
npm run type-check   # tsc --noEmit
npm run build        # Production build
npm start            # Run the production build locally
```

---

## Editing content

Everything textual is in one of four files. You do not need to touch components to update copy.

| What you want to change  | File                    |
| ------------------------ | ----------------------- |
| Name, tagline, email     | `content/site.ts`       |
| Work history             | `content/experience.ts` |
| Skills                   | `content/skills.ts`     |
| Projects / case studies  | `content/projects.ts`   |

### Adding a new project

1. Open `content/projects.ts`.
2. Add a new object to the `projects` array. TypeScript will enforce the shape.
3. Fill in `content: []` with typed blocks (`{ type: "heading", level: 2, text: "..." }`, etc.).
4. The `/projects/[slug]` page, sitemap, and navigation pick it up automatically.

### Swapping the resume

Replace `public/RESUME_PLACEHOLDER.txt` with your `resume.pdf`. The contact section already links to `/resume.pdf`.

---

## Deployment

**Vercel (recommended):**

```bash
# If you don't have the CLI:
npm i -g vercel

vercel            # preview deploy
vercel --prod     # production
```

Or connect the GitHub repo at [vercel.com/new](https://vercel.com/new) — preview URLs generate automatically on every PR.

**Other platforms:**

Netlify, Cloudflare Pages, or any Node host will work — the standard Next.js build output is portable. The OG image handler uses the edge runtime, so a host that supports edge functions (Vercel, Cloudflare) is ideal.

Before deploying, update `metadataBase` in `app/layout.tsx` and `BASE_URL` in `app/sitemap.ts` / `app/robots.ts` to point at your real domain.

---

## Accessibility and performance notes

- Semantic landmarks (`nav`, `main`, `section`, `article`, `footer`) throughout
- `:focus-visible` ring on every interactive element, scoped to keyboard focus
- `aria-label` on the nav and theme toggle
- Fonts loaded via `next/font` with `display: swap` — no FOIT, minimal CLS
- `motion/react` tree-shaken via `experimental.optimizePackageImports`
- Theme color synced to viewport via the `viewport` export
- Reduced motion honored at both component (`useReducedMotion`) and CSS layers

---

## License

Source available for inspection and learning. The design, written content, and likeness remain the author's.

© Calvin Nguyen
