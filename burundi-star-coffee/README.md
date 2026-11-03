# Burundi Star Coffee: website redesign (staging build)

A multi-page, cinematic redesign of [burundistarcoffee.com](https://www.burundistarcoffee.com/) for Burundi Star Coffee, 261 St. John Street, Portland, Maine.
**This is a staging build. The live site has not been touched.**

```
burundi-star-coffee/
├── build.mjs            # node build.mjs → writes ./site (static HTML)
├── src/layout.mjs       # business data (single source of truth), header, footer, SEO, helpers
├── src/pages/*.mjs      # one file per page
├── assets/css/site.css  # design system
├── assets/js/main.js    # interactions + GSAP/ScrollTrigger choreography
├── assets/js/plates.js  # original canvas artwork for every image slot (photo swap built in)
├── assets/vendor/       # GSAP 3.12.5 + ScrollTrigger (vendored, no CDN dependency)
├── scripts/og.mjs       # renders the 1200×630 social share image
└── site/                # BUILT OUTPUT. Upload this folder to any static host
```

Build and preview locally:

```bash
cd burundi-star-coffee && node build.mjs && cd site && python3 -m http.server 4173
```

No npm install is needed: the build uses only Node built-ins.

---

## 1. Audit of the original site

**Limits on this audit.** The redesign environment's network policy blocked direct access to burundistarcoffee.com and the Wayback Machine. The audit was therefore built from the site's pages as indexed by search engines (`/`, `/about/`, `/menus/`, `/our-bagged-coffee/`), the Square store (`burundi-star-coffee.square.site`), and third-party coverage. Visual and performance observations below are inferred from that evidence. Re-check them against the live site before sign-off.

**Platform signals:** The URL structure (`/about/`, `/menus/`, `/our-bagged-coffee/`) is typical of WordPress. Ordering runs on **Square Online**, and delivery runs on Uber Eats and Postmates.

| Area | Finding |
|---|---|
| Content freshness | The menu page was flagged by search as roughly 1,000 days old. Menu prices differ between the site, Square and delivery apps. |
| Business data consistency | One aggregator lists the phone number as (207) 347-0164, while the official site lists (207) 835-0121. Hours vary across Apple Maps, Joe Coffee, NovaCircle and the 2020 Press Herald piece. |
| Storytelling | The strongest asset, Jocelyne's story as a coffee farmer's daughter from Ngozi, sits on a secondary "About The Owner" page instead of leading the brand. |
| Conversion | Ordering lives on a separate Square subdomain and is not reinforced across pages. There is no single "Order" hub, and bagged coffee and café orders are not separated. |
| Missing pages | Origin story, gallery, press and community, a dedicated visit page with an open-now status, and a 404 page. |
| SEO | Page titles are generic ("Home - Burundi Star Coffee", "Menus - Burundi Star Coffee"). Search showed no structured data (LocalBusiness), Open Graph image or sitemap. |
| Press | Substantial genuine coverage exists (Press Herald, Mainebiz, Maine Magazine, Amjambo Africa, SMCC, Portland Food Map), but the site doesn't showcase it. |
| Social and email | Search found no official email, Instagram or Facebook links. |

**Preserve:** the business identity and owners' story, address, phone, the Square ordering integration, the Uber Eats listing, the Menus and bagged-coffee content.
**Redesign:** visual identity, navigation, homepage storytelling, product presentation.
**Add:** origin journey, gallery, press and community, an order hub, visit page with live status, SEO and structured data.
**Remove:** stale prices from on-page menus. Square stays the source of truth for current prices.

## 2. Design concept

A cinematic editorial journal. Full-bleed dark "night roast" chapters alternate with ivory "paper" chapters. A high-contrast Didone display face (Bodoni Moda, used with italic accents) sits against a quiet geometric sans (Jost). Brushed bronze is the only accent, over espresso, near-black, charcoal and cream.

Recurring motifs come from the subject itself: Kirundi words ("Murakaza neza", welcome), the journey from Ngozi province to St. John Street, highland ridges, topographic contours and coffee cherries.

**Motion** (GSAP + ScrollTrigger, all disabled under `prefers-reduced-motion`; content is fully visible without JS):
- Hero: masked line-by-line headline reveal, artwork zoom-in, and scroll-scrubbed parallax with the copy lifting away. The highland artwork responds subtly to the pointer.
- Scroll reveals, layered clip-path image reveals, parallax figures, and a scroll-drawn timeline on Our Story.
- Origin page: stage-by-stage clip reveals.
- 3D tilt product cards, magnetic primary buttons, sweep-fill buttons and underline-draw nav.
- Animated full-screen mobile menu with staggered links. Page transitions use native cross-document View Transitions, with a curtain fallback in other browsers.
- Slow marquee, live steam and drip on the pour-over, and a gallery lightbox with keyboard and swipe support.

## 3. Pages

| Page | File | Highlights |
|---|---|---|
| Home | `index.html` | Cinematic hero, intro, featured coffee, heritage, purpose pillars, café, press strip, visit with live hours, order band |
| Our Story | `our-story.html` | Ngozi roots, scroll-drawn timeline from childhood to 2020 and the microloan, mission, cited sources |
| Our Coffee | `our-coffee.html` | Regular and decaf cards, 12 oz / 5 lb, whole bean / ground, configurator → Square, Mutambu tasting notes, brew guide |
| Café & Menu | `cafe-menu.html` | Accessible tabbed menu (Coffee & Espresso, Chai & Smoothies, Kitchen, Bakery), with pastry partners credited |
| From Burundi to Your Cup | `origin.html` | Five-stage journey. Every block is badged either **About Burundi coffee** (general) or **Burundi Star Coffee** (the business's own practice) |
| Gallery | `gallery.html` | Masonry, six category filters, lightbox with keyboard, swipe and counter |
| Visit Us | `visit.html` | Address and phone with copy buttons, live open/closed status (New York time), hours, Google/Apple directions, click-to-load Google map |
| Order Online | `order.html` | Pickup (Square), bagged coffee, delivery (Uber Eats), how pickup works |
| Press & Community | `press.html` | Nine verified articles, community partners, media contact |
| 404 | `404.html` | Branded not-found page |

## 4. Ordering integrations (preserved)

Nothing was replaced. All payment stays on the existing providers:
- **Square Online:** `https://burundi-star-coffee.square.site/s/order`. It appears in the header CTA, hero, sticky mobile order bar, footer, coffee and menu pages, and the order hub (5 links on the homepage alone).
- **Uber Eats:** the existing store listing.

These are set in one place (`BIZ` in `src/layout.mjs`).

## 5. Content integrity rules followed

- No invented quotes, testimonials, awards, certifications or partnerships. The home page's "testimonials" slot shows **real press headlines** and links to Yelp and Tripadvisor reviews instead.
- The Maine Magazine entry quotes the magazine's own post about its Q&A.
- Menu prices are **omitted** because sources disagree. Square shows current prices.
- Roast levels other than the founding Mutambu medium roast are not claimed. The site says current roast details are on Square.
- Direct trade is described only as the founders' stated **long-term goal**, as reported by Mainebiz.
- Email and social fields are `null` and hidden until confirmed.
- The map on the Visit page is a stylised locator, labelled "not to scale".

## 6. Testing results (Playwright, Chromium)

- **Pages × viewports:** 10 pages × 1440 / 820 / 390 px. There were no console errors, no horizontal overflow, no broken internal links, and exactly one `h1` per page.
- **Interactions (17/17 passed):** mobile menu (open, `aria-expanded`, Escape, focus trap), sticky order bar, ARIA tabs with arrow keys, configurator plus product highlight, gallery filter, lightbox open/arrow/Escape, open-now status, today's-hours highlight, click-to-load map, reduced-motion (all content visible), no-JS rendering, Square links present.
- **Performance (local, mobile viewport):** about 135–185 KB per page, 10–11 requests. CLS is 0.001 to 0.041 and LCP is under 300 ms locally. Artwork is canvas-rendered and lazily painted, so there are no image downloads.
- **Accessibility:** skip link, landmarks, visible focus rings, labelled buttons, `aria-live` status, a `role="img"` label on every artwork slot, AA contrast for body text (bronze text on light uses a darker bronze ink), and 44 px+ touch targets.
- **SEO:** unique titles and descriptions, canonical URLs, Open Graph and Twitter cards, `CafeOrCoffeeShop` JSON-LD (address, hours, founders, menu, order action), `sitemap.xml` and `robots.txt`.

## 7. Remaining deployment requirements

1. **Photography (most important).** No café photos could be downloaded or licensed from this environment, so every image slot shows original canvas artwork made for this site (rights-clean). To use a photo, add `photo: "assets/photos/latte.jpg"` to that `plate()` call (or `data-photo` in HTML) and rebuild. The photo replaces the artwork automatically. Use the café's own photos or properly licensed stock, and do not use AI images presented as the real café.
2. **Logo.** The ring-and-star mark is a placeholder. Supply the official logo as SVG and replace `STAR()` in `src/layout.mjs`.
3. **Confirm with the owners:** current hours, public email, Instagram and Facebook URLs, current roasts and coffee names, and whether shipping is offered. All of these are fields in `BIZ`.
4. **Hosting.** Upload `site/` to the current host or any static host (Netlify, Vercel, Cloudflare Pages, GitHub Pages). For WordPress, use a static-page theme, or keep WP and serve these files from the web root.
5. **Redirects** from old URLs: `/about/` → `/our-story.html`, `/menus/` → `/cafe-menu.html`, `/our-bagged-coffee/` → `/our-coffee.html`. Also configure the host to serve `404.html` for missing pages.
6. **Search Console.** Submit `sitemap.xml` and validate the structured data.
7. **Owner sign-off** on all copy before going live.

## Sources

[About the Owner (official)](https://www.burundistarcoffee.com/about/) · [Menus (official)](https://www.burundistarcoffee.com/menus/) · [Our Bagged Coffee (official)](https://www.burundistarcoffee.com/our-bagged-coffee/) · [Square store](https://burundi-star-coffee.square.site/s/order) · [Portland Press Herald, Aug 2020](https://www.pressherald.com/2020/08/24/run-eat-at-burundi-star-coffee-you-wont-question-whether-the-avocado-toast-is-worth-it/) · [Portland Food Map: opening](https://www.portlandfoodmap.com/burundi-star-coffee-has-opened/) · [Mainebiz: microloans](https://mainebiz.biz/article/lending-a-hand-new-maine-microloan-program-supports-immigrant-owned-small-businesses/) · [Maine Magazine on X](https://x.com/themainemag/status/1273975107371892736) · [Amjambo Africa](https://www.amjamboafrica.com/taste-of-burundi-in-maine-small-coffee-shop-builds-cultural-bridges/) · [SMCC alumni spotlight](https://www.smccme.edu/spotlight-meet-jocelyne-kamikazi/) · [Portland Old Port](https://www.portlandoldport.com/25-woman-owned-businesses-in-portland-maine-that-we-love/) · [Joe Coffee listing (hours)](https://joe.coffee/locations/me/portland/burundi-star-coffee-portland/) · [Uber Eats](https://www.ubereats.com/store/burundi-star-coffee-261-saint-john-streets/YJwhFD-VUhqcHqTL1W_MJA)
