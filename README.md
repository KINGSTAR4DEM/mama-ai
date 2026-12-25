# Mama AI

Mama AI is a mobile-first Nigerian emotional support companion built with Next.js, Supabase, Gemini/OpenAI and Paystack.

## Local development

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000`.

## Supabase

1. Create a Supabase project.
2. Run `supabase/migrations/202612250001_initial_mama_ai.sql` in the Supabase SQL Editor.
3. Enable Email authentication in Supabase Auth.
4. Add `http://localhost:3000/auth/callback` and the production domain callback to Auth redirect URLs.
5. Add Supabase values to Vercel environment variables.

The migration creates `profiles`, `messages`, `mood_entries`, and `payment_events` with RLS. Payment events are server-service-role writes only; never expose the service-role key to the browser.

## Environment variables

Set these in Vercel Project Settings → Environment Variables:

- `GEMINI_API_KEY`
- `GEMINI_MODEL` (default `gemini-2.0-flash`)
- `OPENAI_API_KEY`
- `OPENAI_MODEL` (default `gpt-4o-mini`)
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`
- `PAYSTACK_SECRET_KEY`
- `NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY`
- `NEXT_PUBLIC_APP_URL`

## AI behavior

`/api/chat` uses Gemini first, then OpenAI, then a local safe fallback. It applies a per-IP in-memory limit. Add Redis/Upstash for durable production limits. AI output is not diagnosis or treatment.

## Paystack

Set `PAYSTACK_SECRET_KEY` only on the server.

1. Create a Paystack webhook for `https://your-domain/api/paystack/webhook`.
2. Paystack verifies `x-paystack-signature` against the raw request body.
3. Successful events are stored by reference in `payment_events`, making unlock writes idempotent.
4. Test in Paystack test mode before launch.

The checkout initializes NGN `₦2,000` for Mama Pro and USD `$5` for Gift Mama. A recurring Paystack plan code should be added before production subscription billing.

## Deploy to Vercel

1. Push the repository to GitHub.
2. Import it in Vercel.
3. Add environment variables.
4. Deploy.
5. Set `NEXT_PUBLIC_APP_URL` to the canonical Vercel or custom domain.
6. Configure Supabase redirect URLs and the Paystack webhook.

## Custom domain

In Vercel Project Settings → Domains, add the domain and follow the DNS instructions. Update Supabase, Paystack, and `NEXT_PUBLIC_APP_URL`.

## Android / Play Store TWA

1. Deploy over HTTPS with the PWA manifest and service worker.
2. Generate a signed Android app using Bubblewrap or Android Studio Trusted Web Activity.
3. Set the app origin to the canonical domain.
4. Generate the SHA-256 signing fingerprint.
5. Host `/.well-known/assetlinks.json` with package name and fingerprint.
6. Test install behavior in Chrome, then complete Play Console declarations.

## Validation

```bash
npm run lint
npm run typecheck
npm run build
```
