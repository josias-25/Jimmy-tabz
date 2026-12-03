# DJ Jimmy Tabz — Portfolio & Booking Website

Premium, fully responsive portfolio and booking site for **DJ Jimmy Tabz** (Jimmy Tabura) — professional event and nightlife DJ serving Portland, Maine, Boston, Massachusetts, and surrounding New England communities.

## Stack

- **Next.js 14** (App Router) + **React 18** + **TypeScript**
- **Tailwind CSS** — dark luxury palette (black / charcoal / silver / deep red / purple / neon)
- **Design** adapted from two MotionSites designs: *Verra Events* (black page, hairline frames, canvas vortex ring, cream-to-ember display type, white and frosted buttons) and *Album Flow* (3D cover flow, used for the services)
- **Framer Motion** — intro sequence, scroll-driven "concert" experience, section reveals, sliders, accordions
- **Zod** — booking API validation

## Features

- Sub-4-second opening animation (waveform → name reveal → bass-drop flash) with **Skip Intro**; disabled automatically for reduced-motion users
- Hero: a live canvas vortex ring that follows the pointer, pauses off-screen, drops to a lighter version on slow devices, and shows one still frame for reduced motion
- About, "Where the energy lives" venues, services as a 3D record cover flow (drag, arrow keys or chips; the front record flips to what's included)
- Genre selector that re-lights the section per genre (Afrobeats, Amapiano, Hip-Hop, R&B, Afro-House, Dancehall, Reggae, International, Top 40, Old School, Custom)
- Horizontal-scroll gallery with keyboard-navigable fullscreen lightbox (placeholder frames until approved media is supplied)
- Scroll-driven featured experience ending on "Your Event. Your Crowd. Your Moment."
- Animated New England coverage map (Portland + Boston glow markers)
- Testimonial slider with **clearly labeled placeholders** (no invented reviews)
- Animated FAQ accordion
- Full booking form → `/api/booking` with honeypot spam protection, rate limiting, zod validation, and email delivery via Resend
- Floating desktop CTA + sticky mobile booking bar
- Sound strictly opt-in: a WebAudio-synthesized ambient pulse behind a visible on/off toggle — no autoplay, no copyrighted audio
- SEO: metadata + keywords, Open Graph image, LocalBusiness + Person JSON-LD, sitemap, robots
- Accessibility: keyboard navigation, focus rings, aria labels, strong contrast, `prefers-reduced-motion` support

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Booking Email Delivery

Set these environment variables (e.g. in `.env.local` or your host's dashboard) to deliver booking requests by email via [Resend](https://resend.com):

```bash
RESEND_API_KEY=re_xxx
BOOKING_EMAIL=bookings@example.com   # where requests are sent
BOOKING_FROM=bookings@yourdomain.com # verified sender (optional)
```

Without these variables the API validates and logs requests (development mode).

## Content To Replace Before Launch

- **Photos / video**: gallery and about-section frames are placeholders. Add only media supplied or approved by DJ Jimmy Tabz (`@dj_jimmy_tabz`) — do not scrape Instagram.
- **Testimonials**: placeholder cards are clearly labeled; swap in verified client reviews.
- **Domain**: update `SITE.url` in `lib/site.ts` to the production domain.
- **Music previews**: embed only licensed mixes or authorized SoundCloud embeds.

## Deployment

Any Next.js-compatible host (Vercel recommended): connect the repo, set the env vars above, deploy.
