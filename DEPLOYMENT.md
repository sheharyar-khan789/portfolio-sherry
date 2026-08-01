# Deployment Guide

## Deploy to Vercel (recommended)

1. Push this project to a new GitHub repository:
   ```bash
   git init
   git add .
   git commit -m "Initial commit — portfolio"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo>.git
   git push -u origin main
   ```
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
3. Framework preset: **Next.js** (auto-detected). No environment variables are required for the base site.
4. Click **Deploy**. Vercel will run `npm install` and `npm run build` automatically.
5. Once live, update `siteConfig.url` in `lib/data.ts` to your real Vercel URL (or custom domain), commit, and redeploy — this keeps Open Graph tags and the sitemap accurate.

## Custom domain

In your Vercel project → **Settings → Domains**, add your domain and follow the DNS instructions Vercel provides (usually a single `A`/`CNAME` record).

## Local production build

```bash
npm run build
npm run start
```

> Note: `npm run build` requires internet access to fetch the Google Fonts (Space Grotesk, Inter, JetBrains Mono) used via `next/font/google`. This is normal — it happens automatically on Vercel and on any machine with a regular internet connection. If you ever need to build somewhere fully offline, swap the `next/font/google` imports in `app/layout.tsx` for self-hosted font files via `next/font/local`.

## Before you go live — checklist

- [ ] Add real GitHub repo URLs in `lib/data.ts` and flip `hasRepo: true`
- [ ] Add live demo URLs where available and flip `hasLiveDemo: true`
- [ ] Confirm your GitHub username in `profile.github` (currently unconfirmed — see comment in `lib/data.ts`)
- [ ] Wire up EmailJS or Resend for the contact form (optional — mailto fallback works without it)
- [ ] Update `siteConfig.url` to your final domain
- [ ] Replace `public/Sheharyar_Khan_CV.pdf` whenever your résumé updates
