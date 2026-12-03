# Shaharyar Khan — Portfolio · SK Web Studio

Personal portfolio and studio site: <https://portfolio-sherry.vercel.app>

Built with **Next.js 14 (App Router)**, **TypeScript** and **Tailwind CSS**. No UI, icon or animation libraries; the only
runtime dependencies are Next and React.

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000
```

| Command | What it does |
|---|---|
| `npm run dev` | Development server |
| `npm run build` | Production build (works offline — fonts are self-hosted) |
| `npm start` | Serve the production build |
| `npm run lint` | ESLint (`next/core-web-vitals`) |
| `npm run typecheck` | TypeScript, no emit |
| `npm test` | Contact form + `/api/contact` tests (no network; Resend is stubbed) |

## Structure

```
app/
  page.tsx                 Home: hero, work, services, practices, process, about, FAQ, contact
  work/page.tsx            All case studies
  work/[slug]/page.tsx     One case study per project (statically generated)
  api/contact/route.ts     Contact form endpoint (Resend)
  opengraph-image.tsx      Generated social share image
  sitemap.ts, robots.ts    SEO
  fonts/                   Self-hosted IBM Plex (SIL Open Font License)
components/                Header, footer, home sections, contact form, UI primitives
lib/data.ts                ALL site content — profile, projects, services, FAQ, skills
lib/contact.ts             Contact validation shared by the form and the API
tests/contact.test.ts      Contact tests
public/images/work/        Project screenshots (WebP)
```

## Editing content

Everything text-based lives in **`lib/data.ts`**. Add a project by appending to `projects`; its case study page,
sitemap entry and metadata are generated automatically.

Content rule used throughout: **describe only what can be verified.** Each project has a `verifiedBy` note saying
where its features were checked (source code, live site, or documentation). No testimonials are shown because none
have been collected yet — add a section only with real, attributable quotes.

### Screenshots

Screenshots are real captures of each live site at 1440×900, saved as WebP (quality ~80). The `source` field on each
screenshot is what the frame's address bar shows; it must be the host the shot was really taken on. The Allied
dashboard screens were captured from a local demo with seeded sample data and are labelled that way.

## Contact form

The form posts to `/api/contact`, which validates the input, rate-limits by IP, ignores honeypot spam and sends the
inquiry by email through [Resend](https://resend.com) (HTTP API, no SDK). The visitor's address is set as
`reply_to`, so replying goes straight to them.

If email is not configured, the API returns `503` and the form tells the visitor plainly that nothing was delivered,
offering one-click email and WhatsApp links pre-filled with their message. It never shows a false "sent".

Configuration: see `.env.example` and `DEPLOYMENT.md`.

## Accessibility and performance

- Semantic landmarks, one `h1` per page, labelled form fields with inline errors and focus management
- Skip link, visible focus styles, keyboard-operable mobile menu (Escape closes it)
- `prefers-reduced-motion` respected
- Images via `next/image` (AVIF/WebP, responsive sizes, lazy-loaded below the fold)
- Home page first-load JavaScript ≈ 105 kB
