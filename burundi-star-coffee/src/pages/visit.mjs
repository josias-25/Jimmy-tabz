import { BIZ, btn, orderBtn, split, plate, hoursTable } from "../layout.mjs";

// Stylised locator (no third-party request). The interactive Google map loads only on request.
const MAP = `<svg viewBox="0 0 400 300" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
  <rect width="400" height="300" fill="#1b1511"/>
  <g stroke="#3d2618" stroke-width="10" fill="none" stroke-linecap="round">
    <path d="M-20 70 L420 120"/><path d="M-20 200 L420 250"/><path d="M60 -20 L120 320"/><path d="M290 -20 L340 320"/>
  </g>
  <g stroke="#2b1b12" stroke-width="5" fill="none"><path d="M-20 140 L420 170"/><path d="M190 -20 L230 320"/><path d="M-20 20 Q200 40 420 10"/></g>
  <path d="M120 -20 Q170 140 150 320" stroke="#b48d57" stroke-width="3" fill="none" stroke-dasharray="1 0"/>
  <text x="166" y="60" fill="#b3a28d" font-family="Jost, sans-serif" font-size="9" letter-spacing="2" transform="rotate(78 166 60)">ST. JOHN STREET</text>
  <circle cx="158" cy="156" r="26" fill="#d6b27c" fill-opacity=".12"/><circle cx="158" cy="156" r="14" fill="#d6b27c" fill-opacity=".25"/>
  <circle cx="158" cy="156" r="6" fill="#d6b27c"/>
  <text x="176" y="152" fill="#efe6d6" font-family="Bodoni Moda, serif" font-size="15">Burundi Star</text>
  <text x="176" y="168" fill="#b3a28d" font-family="Jost, sans-serif" font-size="9" letter-spacing="1.5">261 ST. JOHN ST.</text>
  <text x="372" y="282" fill="#b3a28d" font-family="Jost, sans-serif" font-size="10" text-anchor="end">N ↑</text>
</svg>`;

export default {
  slug: "visit",
  title: "Visit Us",
  description: `Visit Burundi Star Coffee at ${BIZ.street}, Portland, ME ${BIZ.zip}. Hours, phone, directions and ordering options.`,
  ld: true,
  body: `
<section class="section" style="padding-top:clamp(140px,16vw,220px)" aria-labelledby="page-title">
  <div class="wrap split split--top">
    <div class="stack-lg">
      <p class="eyebrow">Visit us</p>
      <h1 id="page-title" class="d4"><span class="line"><span>Find us on</span></span><span class="line"><span><em>St. John Street.</em></span></span></h1>
      <p class="status" aria-live="polite">Hours</p>
      <dl class="info-list">
        <div class="info-row"><dt>Address</dt><dd><span>${BIZ.street}<br>${BIZ.city}, ${BIZ.region} ${BIZ.zip}</span><button class="copy" type="button" data-copy="${BIZ.street}, ${BIZ.city}, ${BIZ.region} ${BIZ.zip}">Copy</button></dd></div>
        <div class="info-row"><dt>Phone</dt><dd><a class="num" href="tel:${BIZ.tel}">${BIZ.phone}</a><button class="copy" type="button" data-copy="${BIZ.phone}">Copy</button></dd></div>
        ${BIZ.email ? `<div class="info-row"><dt>Email</dt><dd><a href="mailto:${BIZ.email}">${BIZ.email}</a></dd></div>` : ""}
        <div class="info-row"><dt>Order ahead</dt><dd><a href="${BIZ.squareOrder}" target="_blank" rel="noopener">Square online ordering</a></dd></div>
      </dl>
      <div class="row">${btn(BIZ.googleDirections, "Google Maps Directions", { external: true })}${btn(BIZ.appleMaps, "Apple Maps", { external: true })}</div>
    </div>
    <div class="stack">
      <div class="map" data-clip>${MAP}<button class="btn btn--solid map__load" type="button" data-map-embed="${BIZ.mapEmbed}">Load interactive map</button></div>
      <p class="small muted">Stylised locator, not to scale. The interactive map is provided by Google and loads only when you select it.</p>
    </div>
  </div>
</section>

<section class="section section--paper" aria-labelledby="hours-title">
  <div class="wrap split split--top">
    <div class="stack-lg">
      <p class="eyebrow">Hours</p>
      ${split("h2", "d3", "When we’re <em>pouring.</em>")}
      <p class="muted">Hours can change for holidays and seasons. Please call ahead if you’re making a special trip.</p>
    </div>
    <div>${hoursTable()}</div>
  </div>
</section>

<section class="section" aria-labelledby="getting-title">
  <div class="wrap stack-lg">
    <div class="stack"><p class="eyebrow">Getting here</p><h2 id="getting-title" class="d3">Three ways to <em>reach us.</em></h2></div>
    <div class="pillars" data-reveal data-stagger>
      <div class="pillar"><span class="label muted">In person</span><h3>Walk in</h3><p class="muted">We’re at ${BIZ.street} in Portland. Use the directions links above for the best route from where you are.</p></div>
      <div class="pillar"><span class="label muted">Pickup</span><h3>Order ahead</h3><p class="muted">Order on Square and collect at the counter. No waiting in line.</p><a class="link" href="${BIZ.squareOrder}" target="_blank" rel="noopener">Order on Square</a></div>
      <div class="pillar"><span class="label muted">Delivery</span><h3>Uber Eats</h3><p class="muted">Get coffee and food delivered in the Portland area through Uber Eats.</p><a class="link" href="${BIZ.uberEats}" target="_blank" rel="noopener">Open Uber Eats</a></div>
    </div>
  </div>
</section>

<section class="cta-band section" aria-labelledby="cta-title">
  ${plate("interior", { label: "Illustration of a warm café interior", seed: 81, ratio: "auto" })}
  <div class="wrap stack-lg">
    <p class="eyebrow">Murakaza neza</p>
    <h2 id="cta-title" class="d4">Welcome. <em>Come on in.</em></h2>
    <div class="row">${orderBtn("Order Ahead")}${btn("cafe-menu.html", "See the Menu")}</div>
  </div>
</section>
`,
};
