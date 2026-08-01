# Sheharyar Khan — Portfolio

A production-ready developer portfolio built with Next.js 14 (App Router), TypeScript, Tailwind CSS, Framer Motion, GSAP-ready structure, Lenis smooth scroll, and a lightweight React Three Fiber neural-network hero scene.

## Stack

- **Next.js 14** (App Router, TypeScript)
- **Tailwind CSS** — custom design tokens (`tailwind.config.ts`)
- **Framer Motion** — scroll reveals, page transitions, filter animations
- **Lenis** — smooth scrolling (`components/SmoothScroll.tsx`)
- **React Three Fiber + drei + three.js** — interactive hero scene (`components/HeroScene.tsx`)
- **react-icons** — skill and social icons

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Editing content — one file to touch

Everything text-based (bio, projects, skills, timeline, links, resume path) lives in **`lib/data.ts`**. No component needs to change when you:

- Add or edit a project (`projects` array) — including its GitHub/live URLs and cover image
- Update skills (`skills` array)
- Add a timeline entry (`timeline` array)
- Change contact info or social links (`profile` object)

### Adding your real GitHub repo links

In `lib/data.ts`, for each project set:

```ts
githubUrl: "https://github.com/your-username/your-repo",
hasRepo: true,
```

Until `hasRepo` is `true`, the project card shows a disabled "Code · Soon" badge instead of a dead link — so nothing on the live site ever points to a broken URL.

### Swapping project screenshots

Drop an image into `public/images/` and point `cover` at it in `lib/data.ts`. Prefer `.webp`, ~1600px max width, compressed (`cwebp` or `magick convert -quality 82`).

## Contact form

The contact form (`components/Contact.tsx`) works out of the box via a `mailto:` fallback — no configuration needed. To send messages without opening the visitor's email client, wire up one of:

- **EmailJS** (client-side only): `npm i @emailjs/browser`, then replace the marked block in `handleSubmit`.
- **Resend** (needs a server route): add `app/api/contact/route.ts` that calls the Resend API with your key server-side, then `fetch("/api/contact", ...)` from the form.

Both wire-up points are commented directly in `components/Contact.tsx`.

## Resume download

`profile.resumeUrl` points at `public/Sheharyar_Khan_CV.pdf`. Replace that file to update the résumé; the download button needs no code changes.

## SEO

- Metadata, Open Graph, and Twitter card tags: `app/layout.tsx`
- `robots.txt`: `app/robots.ts`
- `sitemap.xml`: `app/sitemap.ts`
- JSON-LD `Person` structured data: injected in `app/layout.tsx`
- Update `siteConfig.url` in `lib/data.ts` to your real deployed domain once you have one — it feeds metadata, OG tags, and the sitemap.

## Accessibility & performance

- Skip-to-content link, visible focus rings (`focus-ring` utility)
- `prefers-reduced-motion` respected (Lenis, cursor glow, and CSS animations all disable)
- Images served as compressed `.webp` via `next/image`
- 3D hero scene is client-only and code-split (`next/dynamic`, `ssr: false`) so it never blocks first paint
- Heavy sections use `next/dynamic` where appropriate and IntersectionObserver-driven reveals instead of scroll-jank animation loops

## Deployment

See `DEPLOYMENT.md`.
