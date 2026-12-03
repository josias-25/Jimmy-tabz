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

## Booking Notifications

Every booking request is emailed to Jimmy through [Resend](https://resend.com) (free: 3,000 emails a month, 100 a day). The email lists every field, has "Call" and "Email back" buttons, and hitting Reply answers the customer. An optional push alert can also go to Jimmy's phone through the free [ntfy](https://ntfy.sh) app. See `lib/notify.ts` and `.env.example`.

| Variable | Required | What it is |
| --- | --- | --- |
| `RESEND_API_KEY` | yes | Resend → API Keys → Create (sending access) |
| `BOOKING_EMAIL` | yes | Where requests go. Without your own domain, it must be the address the Resend account was opened with |
| `BOOKING_FROM` | no | Leave empty until a domain is verified in Resend, then e.g. `DJ Jimmy Tabz <bookings@yourdomain.com>` |
| `NTFY_TOPIC` | no | A long random topic name Jimmy subscribes to in the ntfy app. The alert holds only event type, date and town |

If the email can't be sent on the live site (missing settings, or Resend refuses), the customer sees an error with the phone number. They never see "sent" for a request Jimmy won't get. In development without settings, requests are printed to the terminal.

## Music & Intro Sound

- `public/audio/amapiano-loop.mp3`: an original 16-bar Amapiano instrumental (112 BPM, F minor). It loops without a gap.
- `public/audio/intro-sting.mp3`: a 9-second logo sting timed to the intro video.

Both are rendered from code by `scripts/synth-audio.mjs`, with no samples, so there is nothing to license. To re-render them, run `node scripts/synth-audio.mjs`, which needs ffmpeg.

Browsers allow no sound until the visitor taps, clicks or presses a key, so the audio works like this:
- The sting plays with the intro where the browser allows it. Otherwise the intro shows **Tap for sound**.
- The music fades in at background level on the visitor's first tap or click, or straight after the sting.
- The navbar button pauses and resumes the music, and the site remembers the choice.
- The music pauses while the tab is hidden.

The playback logic is in `lib/sound.ts`.

To use one of Jimmy's own tracks instead, export it as MP3 and replace `amapiano-loop.mp3`. Then set `AUDIO.loopPad` to `0`, and set `AUDIO.loopLength` to the track's length in seconds.

## Content To Replace Before Launch

- **Photos / video**: About and the first three Gallery cards use approved photos (`public/images/photos`). The other Gallery cards are placeholders. Add only media supplied or approved by DJ Jimmy Tabz (`@dj_jimmy_tabz`) — do not scrape Instagram.
- **Testimonials**: placeholder cards are clearly labeled; swap in verified client reviews.
- **Domain**: update `SITE.url` in `lib/site.ts` to the production domain.
- **Music previews**: embed only licensed mixes or authorized SoundCloud embeds.

## Deployment (free, on Netlify)

Netlify's free plan allows commercial sites and runs the booking API route as a serverless function. `netlify.toml` already holds the build settings.

1. Sign in at [netlify.com](https://app.netlify.com) with GitHub → **Add new site → Import an existing project** → pick this repository and the branch to publish → **Deploy**.
2. **Site configuration → Environment variables**: add `RESEND_API_KEY`, `BOOKING_EMAIL` (and optionally `NTFY_TOPIC`), then **Deploys → Trigger deploy**.
3. Send a test request through the form on the live site and check that the email arrives (look in spam the first time and mark it "not spam").
4. Later, with a domain: add it under **Domain management**, verify it in Resend, set `BOOKING_FROM`, and update `SITE.url` in `lib/site.ts`.
