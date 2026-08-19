# CreatorFlow AI — Shortfy-inspired Next.js dashboard

A complete front-end SaaS dashboard inspired by the structure and UX of Shortfy's AI short-form video app, but using original branding and implementation.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Production

```bash
npm run build
npm start
```

## Included

- Responsive dark dashboard
- Collapsible sidebar
- Home dashboard
- AI video generator flow with simulated generation
- My Videos search/list
- Reddit Video and AI Story Video flows
- Auto Captions, AI Image Generator and Voiceover screens
- Settings and Support pages
- Credits / statistics UI
- Toast notifications
- Tailwind CSS
- Next.js App Router
- No external image assets required

## Making AI generation real

The UI currently simulates generation so it works immediately. To connect an actual provider, add a server route such as:

`app/api/generate/route.ts`

Then call your provider from the `generate()` function in `app/page.tsx`. Keep API keys server-side in `.env.local`.

Recommended environment variables:

```env
AI_API_KEY=your_key
AI_VIDEO_ENDPOINT=https://your-provider.example/v1/generate
```

Do not put private API keys in client-side code.
