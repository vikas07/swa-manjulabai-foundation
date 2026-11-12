# Swa Manjulabai Foundation

Marketing site for **Swa Manjulabai Foundation**  
(*Swa. Manjulabai Shankarrao Mane Samajik Shaikshanik Sanstha*) — Mumbai–Maharashtra.

- Domain: [swamanjulabaifoundation.org](https://swamanjulabaifoundation.org)
- Stack: Vite · React 19 · TypeScript · React Router · **Chakra UI v3**
- Theme tokens in `src/theme.ts`: forest green `#0B3022` · gold `#C9A227` · cream `#F7F3E8`
- Responsive layouts use Chakra breakpoints (`base` / `md` / `lg`) for mobile and desktop

## Run locally

```bash
npm install
npm run dev
```

Build:

```bash
npm run build
npm run preview
```

## Live links

- **GitHub:** https://github.com/vikas07/swa-manjulabai-foundation
- **Site:** https://swamanjulabaifoundation.org  
  Project: `swa-manjulabai-foundation` (connected to the GitHub repo — pushes to `main` auto-deploy)

### Custom domain (`swamanjulabaifoundation.org`)

In the [Vercel project → Settings → Domains](https://vercel.com/vikas07s-projects/swa-manjulabai-foundation/settings/domains), add `swamanjulabaifoundation.org` and point DNS as Vercel instructs.

SPA routing is handled by `vercel.json` rewrites.

## SEO (Google)

Built-in:

- Unique **title + meta description** per route (`src/seo/site.ts` + `Seo` component)
- **Canonical**, Open Graph, Twitter cards, `og-image.jpg`
- **JSON-LD** NGO / WebSite / WebPage schema
- `/robots.txt` and `/sitemap.xml`
- `/donate/success` is `noindex`

After deploy, in [Google Search Console](https://search.google.com/search-console):

1. Add property `https://swamanjulabaifoundation.org`
2. Verify (DNS TXT or HTML meta)
3. Submit sitemap: `https://swamanjulabaifoundation.org/sitemap.xml`
4. Use URL Inspection on `/` and key pages

Note: this is a client-rendered SPA. Google can render JS, but for maximum SEO strength later you can add prerender/SSR.

## Payments (Razorpay & PayPal)

Donations use a provider-agnostic `PaymentService` with adapters for Razorpay and PayPal.  
**Razorpay order API is implemented** at `api/create-order.ts` (Vercel serverless).

| Variable | Where | Purpose |
|----------|--------|---------|
| `VITE_PAYMENTS_MODE` | Frontend | `demo` (default) or `live` |
| `VITE_RAZORPAY_KEY_ID` | Frontend | Razorpay **Key ID** (`rzp_test_…` / `rzp_live_…`) |
| `RAZORPAY_KEY_ID` | Server (optional) | Same Key ID; falls back to `VITE_RAZORPAY_KEY_ID` |
| `RAZORPAY_KEY_SECRET` | **Server only** | Razorpay **Key Secret** — never use `VITE_` |
| `VITE_PAYPAL_CLIENT_ID` | Frontend | PayPal client id (PayPal API still stubbed) |

### Demo mode (default)

With `VITE_PAYMENTS_MODE=demo` (or missing live keys), checkout is simulated and goes to `/donate/success`.

### Enable Razorpay (test first)

1. Create keys in [Razorpay Dashboard → API Keys](https://dashboard.razorpay.com/app/keys) (`rzp_test_…` first).
2. In **Vercel → Project → Settings → Environment Variables**, set:
   - `VITE_PAYMENTS_MODE` = `live`
   - `VITE_RAZORPAY_KEY_ID` = `rzp_test_…`
   - `RAZORPAY_KEY_SECRET` = your secret  
   - `RAZORPAY_WEBHOOK_SECRET` = webhook secret (step 4)  
   Apply to Production (and Preview if you want).
3. Redeploy.
4. In Razorpay → **Webhooks**, add:
   - URL: `https://swamanjulabaifoundation.org/api/razorpay-webhook`
   - Events: `payment.captured`, `payment.failed`, `order.paid`
   - Copy the webhook secret into `RAZORPAY_WEBHOOK_SECRET` and redeploy
5. Open `/donate`, choose Razorpay, complete a test payment.
6. When ready for real money, replace with `rzp_live_…` keys and redeploy.

**Confirmation flow**

1. Browser Checkout → payment done  
2. `POST /api/verify-payment` checks HMAC signature (required before success page)  
3. `POST /api/razorpay-webhook` receives server events (source of truth for captured/failed)

Local payment testing: use `npx vercel dev` (so `/api/*` runs), not only `npm run dev`.

Frontend: `src/payments/`. Server: `api/create-order.ts`, `api/verify-payment.ts`, `api/razorpay-webhook.ts`.

## Content

- Projects: Cancer Accommodation (Kharghar), Jute Skill Development, Rubber Plantation, AASRA
- Contact: `lotus.m9999@gmail.com` · `8108660567` · `9152903789`
- Registration: `748-2012 · GBBSD-F46786G`
- Gallery images: `public/gallery/` · logo: `public/logo.png`

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Local development server |
| `npm run build` | Typecheck + production build |
| `npm run preview` | Preview production build |
| `npm run lint` | Oxlint |
