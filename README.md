# Leoel Holdings — Coming Soon

Production-ready placeholder website for Leoel Holdings, an innovation-driven venture studio and commercialisation platform based in Accra, Ghana.

---

## Tech Stack

| Layer | Choice |
|---|---|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Fonts | Poppins + Open Sans via `next/font` |
| Animation | Framer Motion |
| Forms | React Hook Form + Zod |
| Email | Resend |
| Deployment | Vercel |

---

## Local Development

### Prerequisites
- Node.js 18.17 or later
- npm / yarn / pnpm

### Setup

```bash
# 1. Clone / unzip the project
cd leoel-holdings

# 2. Install dependencies
npm install

# 3. Copy environment variables
cp .env.example .env.local

# 4. Fill in your Resend API key (see Environment Variables below)
# 5. Start the dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Environment Variables

Create a `.env.local` file at the project root (never commit it):

| Variable | Description |
|---|---|
| `RESEND_API_KEY` | Your Resend API key — create one at [resend.com](https://resend.com) |
| `CONTACT_EMAIL_TO` | Address that receives form submissions (default: `hello@leoelholdings.com`) |
| `RESEND_FROM_EMAIL` | Verified sender identity in Resend, e.g. `Leoel Holdings <noreply@leoelholdings.com>` |

> **Important:** The `from` address must use a domain you have verified in Resend. During development you can use `onboarding@resend.dev` (Resend's shared sandbox address) — the email goes to your Resend account's verified email, not to `CONTACT_EMAIL_TO`.

---

## Deploy to Vercel

```bash
# Install Vercel CLI if needed
npm i -g vercel

# Deploy (first time — follow the prompts)
vercel

# Or push to a connected GitHub repo and let Vercel CI handle it
```

After deploying, add the three environment variables in **Vercel → Project → Settings → Environment Variables**.

---

## Customising Content

| What to change | File |
|---|---|
| Hero headline, eyebrow, body copy | `components/Hero.tsx` |
| Form field labels and enquiry types | `components/ContactForm.tsx` |
| Footer contact details | `components/Footer.tsx` |
| Brand colours | `tailwind.config.ts` → `theme.extend.colors` |
| Fonts | `app/layout.tsx` → font imports |
| Page title, description, OG tags | `app/layout.tsx` → `metadata` export |
| Logo mark geometry | `components/Logo.tsx` → `Logomark` SVG polygons |
| Email template | `app/api/contact/route.ts` → `buildEmailText()` |

---

## Project Structure

```
leoel-holdings/
├── app/
│   ├── api/contact/route.ts   # POST endpoint — validates, rate-limits, sends email
│   ├── layout.tsx             # Root layout, fonts, global metadata
│   └── page.tsx               # Single page: Hero → ContactForm → Footer
├── components/
│   ├── Hero.tsx               # Full-viewport hero with animated headline
│   ├── ContactForm.tsx        # React Hook Form + Zod contact form
│   ├── Footer.tsx             # Footer with logo, contact, copyright
│   └── Logo.tsx               # Inline SVG logo — light and dark variants
├── public/
│   ├── favicon.svg            # SVG favicon (logomark)
│   └── assets/                # Place og-image.png and any other assets here
├── styles/
│   └── globals.css            # Tailwind directives + shared CSS classes
├── tailwind.config.ts         # Brand colour palette and font families
├── next.config.mjs
├── tsconfig.json
└── .env.example
```

---

## OG Image

Place a `1200 × 630 px` image at `public/og-image.png` before going live. It is referenced in the `<head>` metadata and used by social platforms when the URL is shared.

---

## Rate Limiting

The contact API uses a simple in-memory Map limited to **5 requests per IP per 10 minutes**. This works per serverless instance. For multi-instance production traffic, replace the `rateLimitStore` block in `app/api/contact/route.ts` with [Upstash Redis Rate Limit](https://upstash.com/docs/redis/sdks/ratelimit-ts/overview).
ls -la
