# Vrikasa demo site

Next.js (App Router) + Tailwind CSS + Framer Motion. Fonts are self-hosted via npm, so no external font requests.

## Run locally
    npm install
    npm run dev        # http://localhost:3000

## Deploy to Vercel
1. Push this folder to a GitHub repo.
2. vercel.com > Add New > Project > import the repo. No settings need changing (framework: Next.js).
3. Optional: add env var NEXT_PUBLIC_WHATSAPP (digits with country code, e.g. 919XXXXXXXXX) so the enquiry form opens WhatsApp. Without it the form runs in demo mode.

Or from the terminal: `npx vercel` then `npx vercel --prod`.

## Where things are
- lib/config.ts: brand details, Instagram link, finishes
- components/: Hero, RoomScene (cursor parallax), Collections, Customizer (live finish preview), Enquiry, Process, Visit
