# Deployment

The site is deployed on Vercel from the `main` branch of
`github.com/sheharyar-khan789/portfolio-sherry`. Pushing to `main` deploys to production; other branches get
preview URLs.

## 1. Configure the contact form (required for the form to send email)

1. Create a free account at <https://resend.com> and an API key at <https://resend.com/api-keys>.
2. In Vercel → **portfolio-sherry → Settings → Environment Variables**, add for *Production* (and *Preview* if you
   want to test there):

   | Name | Value |
   |---|---|
   | `RESEND_API_KEY` | the key from step 1 |
   | `CONTACT_TO_EMAIL` | the inbox that should receive inquiries |
   | `CONTACT_FROM_EMAIL` | *optional* — e.g. `SK Web Studio <hello@yourdomain.com>` |

3. **Sender address.** Without `CONTACT_FROM_EMAIL`, Resend's test sender `onboarding@resend.dev` is used, which can
   only deliver to the email address of your own Resend account — so set `CONTACT_TO_EMAIL` to that address. To send
   from your own domain, verify the domain in Resend (Domains → Add) and set `CONTACT_FROM_EMAIL`.
4. Redeploy (Deployments → ⋯ → Redeploy) so the new variables are picked up.
5. Test: submit the form on the live site. You should see "Message sent" and receive the email. If you see the
   yellow "could not be sent" panel, check **Vercel → Logs** for lines starting with `[contact]`.

## 2. Deploy

```bash
git checkout main
git merge redesign/professional-portfolio
git push origin main
```

Or open a pull request from `redesign/professional-portfolio` and merge it on GitHub; Vercel builds the preview
automatically.

## 3. Custom domain (optional)

Vercel → Settings → Domains → add the domain and follow the DNS instructions. Then update `siteConfig.url` in
`lib/data.ts` so canonical URLs, Open Graph tags, the sitemap and structured data use it.

## Local production check

```bash
npm ci
npm run typecheck && npm run lint && npm test && npm run build
npm start
```

## Before go-live checklist

- [ ] Contact form env vars set and a test inquiry received
- [ ] `profile.email` and `profile.linkedin` in `lib/data.ts` are the ones you want public
- [ ] `public/Shaharyar_Khan_CV.pdf` is your current CV
- [ ] Submit `https://<your-domain>/sitemap.xml` in Google Search Console
