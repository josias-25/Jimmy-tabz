// Shared business data, layout and helpers for the Burundi Star Coffee static site.
// Every business fact here was verified against public sources in November 2026 (see SOURCES in
// README.md). Fields set to null are unverified and are hidden on the site until filled in.

export const SITE_URL = "https://www.burundistarcoffee.com";

export const BIZ = {
  name: "Burundi Star Coffee",
  owners: ["Jocelyne Kamikazi", "André Nzeyimana"],
  street: "261 St. John Street",
  city: "Portland",
  region: "ME",
  zip: "04102",
  phone: "(207) 835-0121",
  tel: "+12078350121",
  email: null, // TODO: confirm the café's public email before launch
  instagram: null, // TODO: confirm official handle
  facebook: null, // TODO: confirm official page URL
  opened: "March 2020",
  // Hours as listed on Apple Maps, Joe Coffee and Wanderlog (Nov 2026). Confirm with the café before launch.
  hours: [
    { day: "Sunday", open: null },
    { day: "Monday", open: "07:00", close: "15:00" },
    { day: "Tuesday", open: "07:00", close: "15:00" },
    { day: "Wednesday", open: "07:00", close: "15:00" },
    { day: "Thursday", open: "07:00", close: "15:00" },
    { day: "Friday", open: "07:00", close: "15:00" },
    { day: "Saturday", open: "08:00", close: "15:00" },
  ],
  // Existing, working integrations (preserved — this site links to them, it does not replace them)
  squareOrder: "https://burundi-star-coffee.square.site/s/order",
  squareStore: "https://burundi-star-coffee.square.site/",
  uberEats: "https://www.ubereats.com/store/burundi-star-coffee-261-saint-john-streets/YJwhFD-VUhqcHqTL1W_MJA",
  googleMaps: "https://www.google.com/maps/search/?api=1&query=Burundi%20Star%20Coffee%2C%20261%20St%20John%20St%2C%20Portland%2C%20ME%2004102",
  googleDirections: "https://www.google.com/maps/dir/?api=1&destination=261%20St%20John%20St%2C%20Portland%2C%20ME%2004102",
  appleMaps: "https://maps.apple.com/?q=Burundi%20Star%20Coffee&address=261%20St%20John%20St%2C%20Portland%2C%20ME%2004102",
  mapEmbed: "https://www.google.com/maps?q=261%20St%20John%20St%2C%20Portland%2C%20ME%2004102&output=embed",
  yelp: "https://www.yelp.com/biz/burundi-star-coffee-portland",
  tripadvisor: "https://www.tripadvisor.com/Restaurant_Review-g40827-d20983758-Reviews-Burundi_Star_Coffee-Portland_Maine.html",
};

export const NAV = [
  { href: "our-story.html", label: "Our Story" },
  { href: "our-coffee.html", label: "Our Coffee" },
  { href: "cafe-menu.html", label: "Café & Menu" },
  { href: "origin.html", label: "Burundi to Your Cup" },
  { href: "gallery.html", label: "Gallery" },
  { href: "press.html", label: "Press" },
  { href: "visit.html", label: "Visit" },
];

const fmt = (hm) => {
  const [h, m] = hm.split(":").map(Number);
  const ap = h >= 12 ? "pm" : "am";
  const hh = h % 12 || 12;
  return m ? `${hh}:${String(m).padStart(2, "0")} ${ap}` : `${hh} ${ap}`;
};
const mins = (hm) => { const [h, m] = hm.split(":").map(Number); return h * 60 + m; };

export const hoursJS = () =>
  `<script>window.BSC_HOURS=${JSON.stringify(
    BIZ.hours.map((d) => (d.open ? { open: mins(d.open), close: mins(d.close), openLabel: fmt(d.open), closeLabel: fmt(d.close) } : { open: null }))
  )};</script>`;

export const hoursTable = () => {
  const order = [1, 2, 3, 4, 5, 6, 0];
  return `<table class="hours"><caption class="sr-only">Opening hours</caption><tbody>${order
    .map((i) => {
      const d = BIZ.hours[i];
      return `<tr data-day="${i}"><td>${d.day}</td><td>${d.open ? `${fmt(d.open)} – ${fmt(d.close)}` : "Closed"}</td></tr>`;
    })
    .join("")}</tbody></table>`;
};

export const hoursShort = "Mon–Fri 7 am – 3 pm · Sat 8 am – 3 pm · Sun closed";

export const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

// Four-point "star" mark in a ring. Placeholder until the café's official logo file is supplied.
export const STAR = (cls = "") => `<svg class="${cls}" viewBox="0 0 48 48" aria-hidden="true" focusable="false"><circle cx="24" cy="24" r="22.5" fill="none" stroke="currentColor" stroke-opacity=".55"/><path d="M24 8 C25.2 18.5 29.5 22.8 40 24 C29.5 25.2 25.2 29.5 24 40 C22.8 29.5 18.5 25.2 8 24 C18.5 22.8 22.8 18.5 24 8 Z" fill="#d6b27c"/><circle cx="24" cy="24" r="14" fill="none" stroke="#d6b27c" stroke-opacity=".35" stroke-dasharray="1 3"/></svg>`;

const ARROW = `<span class="arrow" aria-hidden="true"></span>`;
export const btn = (href, label, { solid = false, external = false, cls = "" } = {}) =>
  `<a class="btn${solid ? " btn--solid" : ""}${cls ? " " + cls : ""}" href="${href}"${external ? ' target="_blank" rel="noopener"' : ""}>${label}${ARROW}${external ? '<span class="sr-only"> (opens in a new tab)</span>' : ""}</a>`;
export const orderBtn = (label = "Order Online", opts = {}) => btn(BIZ.squareOrder, label, { solid: true, external: true, ...opts });

// Headline with per-line masks for the text reveal. Lines separated by "|".
export const split = (tag, cls, text) =>
  `<${tag} class="${cls}" data-split>${text
    .split("|")
    .map((l) => `<span class="line"><span>${l.trim()}</span></span>`)
    .join("")}</${tag}>`;

// Image slot. art = generative artwork key; photo = optional real photograph path that replaces it.
export const plate = (art, { label, ratio = "4 / 5", seed = 11, opts = null, photo = "", live = false, cls = "" } = {}) =>
  `<div class="plate${cls ? " " + cls : ""}" role="img" aria-label="${esc(label)}" data-art="${art}" data-seed="${seed}"${opts ? ` data-opts='${JSON.stringify(opts)}'` : ""}${photo ? ` data-photo="${photo}"` : ""}${live ? ' data-live="1"' : ""} style="--ratio:${ratio}"></div>`;

export const figure = (art, o = {}) =>
  `<figure class="plate-wrap"${o.clip === false ? "" : " data-clip"}>${plate(art, o)}${o.caption ? `<figcaption><span>${o.caption}</span>${o.note ? `<span>${o.note}</span>` : ""}</figcaption>` : ""}</figure>`;

export const bag = (name, meta, decaf = false) =>
  `<div class="product__bag" aria-hidden="true"><div class="bag${decaf ? " bag--decaf" : ""}">${STAR()}<div class="bag__name">${name}</div><div class="bag__meta">${meta}</div></div></div>`;

const LD_BUSINESS = () => ({
  "@context": "https://schema.org",
  "@type": "CafeOrCoffeeShop",
  "@id": `${SITE_URL}/#business`,
  name: BIZ.name,
  url: `${SITE_URL}/`,
  telephone: BIZ.tel,
  image: `${SITE_URL}/assets/img/og.png`,
  logo: `${SITE_URL}/assets/img/favicon.svg`,
  priceRange: "$",
  servesCuisine: ["Coffee", "Café", "Burundian"],
  address: { "@type": "PostalAddress", streetAddress: "261 St John St", addressLocality: BIZ.city, addressRegion: BIZ.region, postalCode: BIZ.zip, addressCountry: "US" },
  hasMenu: `${SITE_URL}/cafe-menu.html`,
  acceptsReservations: false,
  founder: BIZ.owners.map((n) => ({ "@type": "Person", name: n })),
  foundingDate: "2020-03",
  openingHoursSpecification: [
    { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "07:00", closes: "15:00" },
    { "@type": "OpeningHoursSpecification", dayOfWeek: "Saturday", opens: "08:00", closes: "15:00" },
  ],
  potentialAction: { "@type": "OrderAction", target: BIZ.squareOrder },
});

export function head({ slug, title, description, fragment = false, ld = false }) {
  const url = `${SITE_URL}/${slug === "index" ? "" : slug + ".html"}`;
  const fullTitle = slug === "index" ? "Burundi Star Coffee" : `${title} · Burundi Star Coffee`;
  return `<title>${fullTitle}</title>
${fragment ? '<meta name="claude:viewport-fit-sides" content="cover">\n' : ""}<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${url}">
<meta name="theme-color" content="#120d0a">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Burundi Star Coffee">
<meta property="og:title" content="${esc(fullTitle)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE_URL}/assets/img/og.png">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="assets/img/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bodoni+Moda:ital,opsz,wght@0,6..96,400..600;1,6..96,400..600&family=Jost:wght@300..600&display=swap">
<link rel="stylesheet" href="assets/css/site.css">
${ld ? `<script type="application/ld+json">${JSON.stringify(LD_BUSINESS())}</script>` : ""}`;
}

export function header(slug) {
  const cur = (h) => (h === `${slug}.html` ? ' aria-current="page"' : "");
  return `<a class="skip" href="#main">Skip to content</a>
<div class="curtain" aria-hidden="true"></div>
<header class="site-header">
  <div class="wrap nav-bar">
    <a class="brand" href="./" aria-label="Burundi Star Coffee, home">${STAR()}<span><span class="brand-name">Burundi Star</span><span class="brand-sub">Coffee · Portland, Maine</span></span></a>
    <nav aria-label="Primary"><ul class="nav-links">${NAV.map((n) => `<li><a href="${n.href}"${cur(n.href)}>${n.label}</a></li>`).join("")}</ul></nav>
    <a class="btn btn--solid nav-cta" href="order.html"${cur("order.html")}>Order Online</a>
    <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="menu-panel"><span class="label">Menu</span><span class="bars" aria-hidden="true"></span></button>
  </div>
</header>
<div class="menu-panel" id="menu-panel" aria-hidden="true">
  <nav aria-label="Mobile">
    <ol>
      <li><a href="./"${slug === "index" ? ' aria-current="page"' : ""}><small>00</small>Home</a></li>
      ${NAV.map((n, i) => `<li><a href="${n.href}"${cur(n.href)}><small>${String(i + 1).padStart(2, "0")}</small>${n.label}</a></li>`).join("\n      ")}
      <li><a href="order.html"${cur("order.html")}><small>08</small>Order Online</a></li>
    </ol>
  </nav>
  <div class="menu-meta">
    <div><span class="label">Visit</span><br>${BIZ.street}<br>${BIZ.city}, ${BIZ.region} ${BIZ.zip}</div>
    <div><span class="label">Call</span><br>${BIZ.phone}</div>
    <div><span class="label">Hours</span><br>${hoursShort}</div>
  </div>
</div>`;
}

export function footer() {
  return `<footer class="site-footer">
  <div class="wrap">
    <p class="footer-mark" aria-hidden="true">Murakaza <em>neza.</em></p>
    <p class="muted small" style="margin-top:12px">“Welcome” in Kirundi, the language of Burundi.</p>
    <div class="footer-grid">
      <div>
        <h2>Visit</h2>
        <address>${BIZ.name}<br>${BIZ.street}<br>${BIZ.city}, ${BIZ.region} ${BIZ.zip}</address>
        <p style="margin-top:12px"><a href="tel:${BIZ.tel}">${BIZ.phone}</a></p>
      </div>
      <div>
        <h2>Hours</h2>
        <ul><li class="muted">Mon – Fri · 7 am – 3 pm</li><li class="muted">Saturday · 8 am – 3 pm</li><li class="muted">Sunday · Closed</li></ul>
      </div>
      <div>
        <h2>Explore</h2>
        <ul>${NAV.map((n) => `<li><a href="${n.href}">${n.label}</a></li>`).join("")}</ul>
      </div>
      <div>
        <h2>Order</h2>
        <ul>
          <li><a href="${BIZ.squareOrder}" target="_blank" rel="noopener">Order ahead on Square</a></li>
          <li><a href="our-coffee.html">Bagged coffee</a></li>
          <li><a href="${BIZ.uberEats}" target="_blank" rel="noopener">Delivery on Uber Eats</a></li>
          <li><a href="order.html">All ordering options</a></li>
        </ul>
      </div>
    </div>
    <div class="footer-base">
      <span>© <span id="year">2026</span> ${BIZ.name}. Woman-owned in Portland, Maine.</span>
      <span>Coffee from Burundi, poured on St. John Street.</span>
    </div>
  </div>
</footer>
<nav class="order-bar" aria-label="Quick actions">
  <a class="btn" href="visit.html">Visit</a>
  <a class="btn btn--solid" href="${BIZ.squareOrder}" target="_blank" rel="noopener">Order Online<span class="sr-only"> (opens in a new tab)</span></a>
</nav>`;
}

export function page({ slug, title, description, body, ld = false, fragment = false }) {
  const scripts = `${hoursJS()}
<script src="assets/vendor/gsap.min.js" defer></script>
<script src="assets/vendor/ScrollTrigger.min.js" defer></script>
<script src="assets/js/plates.js" defer></script>
<script src="assets/js/main.js" defer></script>`;
  const inner = `${header(slug)}
<main id="main">
${body}
</main>
${footer()}
${scripts}`;
  if (fragment) return `${head({ slug, title, description, fragment: true, ld })}\n${inner}\n`;
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
${head({ slug, title, description, ld })}
</head>
<body>
${inner}
</body>
</html>
`;
}
