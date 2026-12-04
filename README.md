# DJ Jimmy Tabz — Portfolio & Booking Website

Premium, fully responsive portfolio and booking site for **DJ Jimmy Tabz** (Jimmy Tabura) — professional event and nightlife DJ serving Portland, Maine, Boston, Massachusetts, and surrounding New England communities.

## Stack

- **Next.js 14** (App Router) + **React 18** + **TypeScript**
- **Tailwind CSS** — dark luxury palette (black / charcoal / silver / deep red / purple / neon)
- **Design** adapted from two MotionSites designs: *Verra Events* (black page, hairline frames, canvas vortex ring, cream-to-ember display type, white and frosted buttons) and *Album Flow* (3D cover flow, used for the services)
- **Framer Motion** — intro sequence, scroll-driven "concert" experience, section reveals, sliders, accordions
- **Zod** — booking API validation

## Pages

| Page | Address | What's on it |
| --- | --- | --- |
| Home | `/` | Vortex hero, genre ticker, **Explore** cards linking every page, the scroll-driven "Your Event. Your Crowd. Your Moment." sequence, booking banner |
| About | `/about` | Jimmy's story with his photos, strengths, and a **Leave a review** form (`/api/review`) |
| Services | `/services` | Services as a 3D record cover flow (drag, arrow keys or chips; the front record flips to what's included) |
| Music | `/music` | Genre selector that re-lights the section per genre, genre ticker |
| Gallery | `/gallery` | Photo strip with a keyboard-navigable full-screen view |
| Events | `/events` | Performance highlights and a Google Map of the Portland → Boston route (optional key: `NEXT_PUBLIC_GOOGLE_MAPS_EMBED_KEY`, see `.env.example`) |
| Booking | `/booking` | Booking form (`/api/booking`) and FAQ |
| Privacy, Terms | `/privacy`, `/terms` | Policies |

The header, footer, floating booking buttons, intro and sound live in the root layout (`app/layout.tsx`). Moving between pages is client-side, so the music keeps playing. Each page has its own title, description, canonical address and a single `<h1>` (`components/PageLead.tsx`); all pages are in the sitemap.

## Features

- Gold logo intro, scored with the site's track (its drop hits as the logo locks in). It plays once per visit, only when the visit starts on the homepage, and always has **Skip intro**; it is off for reduced-motion visitors
- Hero: a live canvas vortex ring that follows the pointer, pauses off-screen, drops to a lighter version on slow devices, and shows one still frame for reduced motion
- Original Amapiano background music (see below) with a navbar on/off button
- Booking form with honeypot spam protection, rate limiting, zod validation and email to Jimmy (see below)
- Floating desktop booking button + sticky mobile booking bar (hidden on the booking page)
- SEO: per-page metadata, Open Graph image, LocalBusiness + Person JSON-LD, sitemap, robots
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

## Music

`public/audio/log-drum-drop.mp3` is "Log-Drum Drop", supplied for the site (made with Suno). It is the soundtrack for the intro and the whole site. The web copy has the trailing silence trimmed, the cover image removed, and is encoded at 128 kbps.

Browsers allow no sound until the visitor taps, clicks or presses a key, so:
- During the intro, the track starts just before its drop, where the browser allows it. The drop (88.08 s into the file) lands as the gold logo locks in (2.92 s into the video). Otherwise the intro shows **Tap for sound**, which joins the track at the matching point.
- When the intro ends, the same playback carries on and eases down to background level. Skipping the intro without sound starts the music at the drop.
- With no intro (another page, a return visit, reduced motion), the track starts from the top, fading in, on the first tap or click.
- The track loops for as long as the visitor stays. The navbar button pauses and resumes it, and the site remembers the choice. It pauses while the tab is hidden.

The playback logic is in `lib/sound.ts`. To use a different track, replace the file and update `AUDIO` there: `drop` is where the track's big moment is, which is lined up with the logo.

## Content To Replace Before Launch

- **Photos / video**: About and the first three Gallery cards use approved photos (`public/images/photos`). The other Gallery cards are placeholders. Add only media supplied or approved by DJ Jimmy Tabz (`@dj_jimmy_tabz`) — do not scrape Instagram.
- **Reviews**: clients leave reviews through the form on the About page. Each one is emailed to Jimmy (same settings as bookings) with whether they agreed to be shown; nothing is published automatically. Featuring approved reviews on the site is a small follow-up once there are some.
- **Domain**: update `SITE.url` in `lib/site.ts` to the production domain.
- **Music previews**: embed only licensed mixes or authorized SoundCloud embeds.

## Deployment (free, on Netlify)

Netlify's free plan allows commercial sites and runs the booking API route as a serverless function. `netlify.toml` already holds the build settings.

1. Sign in at [netlify.com](https://app.netlify.com) with GitHub → **Add new site → Import an existing project** → pick this repository and the branch to publish → **Deploy**.
2. **Site configuration → Environment variables**: add `RESEND_API_KEY`, `BOOKING_EMAIL` (and optionally `NTFY_TOPIC`), then **Deploys → Trigger deploy**.
3. Send a test request through the form on the live site and check that the email arrives (look in spam the first time and mark it "not spam").
4. Later, with a domain: add it under **Domain management**, verify it in Resend, set `BOOKING_FROM`, and update `SITE.url` in `lib/site.ts`.
