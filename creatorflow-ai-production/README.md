# CreatorFlow AI — production SaaS stage

This version upgrades the original dashboard into a real SaaS architecture:

- Supabase Auth (email/password)
- Postgres profile + video + credit ledger
- Atomic credit spending/refunds via Postgres RPC
- Replicate async video generation
- Replicate webhook → persistent Supabase Storage
- Signed download URLs
- Stripe Checkout credit packs
- Stripe webhook idempotency via `purchases.stripe_session_id`
- Protected dashboard/API routes
- Vercel-friendly Next.js App Router

## 1. Install

```bash
npm install
cp .env.example .env.local
npm run dev
```

## 2. Supabase

Create a Supabase project. The current Supabase Next.js guidance uses cookie-based Auth with `@supabase/ssr`. Run `supabase/schema.sql` in the SQL Editor.

Create a **private** Storage bucket named `videos`.

Add:
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`

Do not expose the service-role key to the browser.

## 3. Replicate

Create a Replicate API token and choose a video model. Put its owner/model slug in:

```env
REPLICATE_MODEL=owner/model
```

If the model calls its prompt input something other than `prompt`, set:

```env
REPLICATE_PROMPT_FIELD=your_field
```

The app creates an async prediction and supplies a webhook URL. When Replicate completes, the webhook downloads the provider output and stores it permanently in Supabase Storage.

Your deployed app must be reachable over HTTPS for the webhook:

```env
NEXT_PUBLIC_APP_URL=https://your-domain.com
```

## 4. Stripe

Create products/prices if you want to replace the built-in one-time credit packs. The included checkout route currently creates Stripe PriceData dynamically for:

- 80 credits — $9
- 250 credits — $19
- 700 credits — $49

Add:

```env
STRIPE_SECRET_KEY=
STRIPE_WEBHOOK_SECRET=
```

Configure a Stripe webhook endpoint:

```text
https://your-domain.com/api/webhooks/stripe
```

Subscribe to `checkout.session.completed`.

For local development, use the Stripe CLI to forward webhook events.

## 5. Deploy

Push the project to GitHub and import it into Vercel. Add all environment variables in Vercel Project Settings → Environment Variables, then redeploy.

## Architecture

```text
Browser
   │
   ├── Supabase Auth
   │
   ├── POST /api/generate
   │       │
   │       ├── spend credits
   │       ├── create video DB row
   │       └── create Replicate prediction
   │
   ├── Replicate webhook
   │       │
   │       ├── receive completed output
   │       ├── download provider video
   │       └── upload to private Supabase Storage
   │
   ├── GET /api/videos/:id/download
   │       └── signed download URL
   │
   └── POST /api/checkout
           │
           └── Stripe Checkout
                   │
                   └── Stripe webhook → add credits
```

## Important production notes

- Verify Replicate webhook signatures before using this in production. The webhook handler is intentionally isolated so signature verification can be added with your Replicate signing secret.
- Never expose `SUPABASE_SERVICE_ROLE_KEY`, `STRIPE_SECRET_KEY`, or `REPLICATE_API_TOKEN` client-side.
- Video files can be large. For higher volume, move provider-output ingestion to a dedicated worker/object-storage pipeline.
- If you need captions, music, overlays, or multi-scene composition, add a dedicated render worker rather than doing long FFmpeg work inside a Vercel request.
