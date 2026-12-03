# Wang Training Systems main website

Next.js 14, React, TypeScript, Stripe Checkout, and Resend.

## Local development

Requirements: Node.js 18.17 or later and npm.

1. Install dependencies:

   ```sh
   npm install
   ```

2. Create your local environment file (PowerShell):

   ```powershell
   Copy-Item .env.example .env.local
   ```

3. Replace the example values in `.env.local` with your own dashboard credentials.
4. Start the development server:

   ```sh
   npm run dev
   ```

Open [http://localhost:3000](http://localhost:3000).

## Environment variables

| Variable | Purpose |
| --- | --- |
| `RESEND_API_KEY` | Secret Resend API key used by server-side email routes. |
| `RESEND_FROM` | Verified sender identity used for contact and purchase emails. |
| `STRIPE_SECRET_KEY` | Secret Stripe API key used by server-side checkout. |
| `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` | Stripe publishable key; intended to be exposed in the browser. |
| `STRIPE_WEBHOOK_SECRET` | Secret used to verify Stripe webhook requests. |
| `STRIPE_PRICE_WANG_SQUAT` | Stripe Price ID for the Wang Squat program. |
| `STRIPE_PRICE_WANG_DEADLIFT` | Stripe Price ID for the Wang Deadlift program. |
| `STRIPE_PRICE_RECOMP_PROGRAM` | Stripe Price ID for the Recomp program. |
| `STRIPE_PRICE_RECOMPOSITION_BLUEPRINT` | Stripe Price ID for the Recomposition Blueprint. |
| `NEXT_PUBLIC_SITE_URL` | Base site URL used to build checkout return links. |

`NEXT_PUBLIC_*` values are included in browser bundles, so only use that prefix for
values that are safe to make public. Keep secret keys in `.env.local` locally and
in your hosting provider's environment-variable settings in production. `.env*`
files are ignored by Git; `.env.example` is a placeholder template and contains
no credentials.

For Resend, create an API key in the Resend dashboard and verify the domain used
by `RESEND_FROM`. Use Stripe test-mode keys, webhook secret, and Price IDs for
local testing; configure live-mode values separately in production.

## Common commands

- `npm run dev` — start local development
- `npm run build` — create a production build
- `npm start` — serve the production build
- `npx tsc --noEmit` — check TypeScript types

ESLint is not configured in this repository yet; `npm run lint` will prompt you
to choose a configuration. Existing lint findings should be reviewed before
making lint a required build check.

