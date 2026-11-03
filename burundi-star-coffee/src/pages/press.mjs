import { BIZ, btn, split, plate } from "../layout.mjs";

// Verified coverage only. Titles are the publications' own headlines.
export const PRESS = [
  { outlet: "Portland Press Herald", title: "Run &amp; Eat: At Burundi Star Coffee, you won’t question whether the avocado toast is worth it", date: "August 24, 2020", url: "https://www.pressherald.com/2020/08/24/run-eat-at-burundi-star-coffee-you-wont-question-whether-the-avocado-toast-is-worth-it/" },
  { outlet: "Amjambo Africa", title: "Taste of Burundi in Maine: small coffee shop builds cultural bridges", date: "", url: "https://www.amjamboafrica.com/taste-of-burundi-in-maine-small-coffee-shop-builds-cultural-bridges/" },
  { outlet: "Mainebiz", title: "Lending a hand: New Maine microloan program supports immigrant-owned small businesses", date: "", url: "https://mainebiz.biz/article/lending-a-hand-new-maine-microloan-program-supports-immigrant-owned-small-businesses/" },
  { outlet: "Maine Magazine · Q&amp;A", title: "Jocelyne Kamikazi and Andre Nzeyimana opened their Portland coffee shop, Burundi Star Coffee, to start a coffee company that provides higher prices for coffee farmers in their home country.", date: "June 2020", url: "https://x.com/themainemag/status/1273975107371892736" },
  { outlet: "Portland Food Map", title: "Burundi Star Coffee Has Opened", date: "March 2020", url: "https://www.portlandfoodmap.com/burundi-star-coffee-has-opened/" },
  { outlet: "Portland Food Map", title: "Mainebiz: Burundi Star Coffee", date: "", url: "https://www.portlandfoodmap.com/burundi-star-in-mainebiz/" },
  { outlet: "Amjambo Africa", title: "Burundi Star Coffee", date: "", url: "https://www.amjamboafrica.com/burundi-star-coffee/" },
  { outlet: "Southern Maine Community College", title: "Alumni Spotlight: Meet Jocelyne Kamikazi", date: "", url: "https://www.smccme.edu/spotlight-meet-jocelyne-kamikazi/" },
  { outlet: "Portland Old Port", title: "25+ Woman Owned Businesses in Portland, Maine That We Love", date: "", url: "https://www.portlandoldport.com/25-woman-owned-businesses-in-portland-maine-that-we-love/" },
];

export default {
  slug: "press",
  title: "Press & Community",
  description: "Press coverage of Burundi Star Coffee in Portland, Maine, and the community partners behind the café: local bakers, the Indus Fund and the International Women’s Coffee Alliance.",
  body: `
<section class="hero hero--page" aria-labelledby="page-title">
  <div class="hero__art">${plate("contour", { label: "Topographic line artwork", seed: 31, ratio: "auto" })}</div>
  <div class="hero__content wrap">
    <p class="eyebrow">Press &amp; community</p>
    <h1 id="page-title" class="d5" style="margin-top:22px"><span class="line"><span>Told in</span></span><span class="line"><span><em>Maine’s</em> pages.</span></span></h1>
    <p class="lede">A record of the stories written about Burundi Star Coffee, and the people and organizations who helped build it.</p>
  </div>
</section>

<section class="section section--paper" aria-labelledby="coverage-title">
  <div class="wrap stack-lg">
    <div class="split split--top">
      <div class="stack"><p class="eyebrow">Coverage</p><h2 id="coverage-title" class="d3">Articles &amp; <em>features</em></h2></div>
      <p class="muted" data-reveal>Each link opens the original publication. The Maine Magazine entry quotes the magazine’s own post introducing its Q&amp;A.</p>
    </div>
    <ul class="press-list" data-reveal data-stagger>
      ${PRESS.map((p) => `<li class="press-item"><a href="${p.url}" target="_blank" rel="noopener"><span class="outlet">${p.outlet}</span><span class="headline">${p.title}</span><span class="meta">${p.date || "Read"} ↗<span class="sr-only"> (opens in a new tab)</span></span></a></li>`).join("\n      ")}
    </ul>
  </div>
</section>

<section class="section" aria-labelledby="community-title">
  <div class="wrap stack-lg">
    <div class="split split--top">
      <div class="stack"><p class="eyebrow">Community</p>${split("h2", "d3", "The people who|<em>build</em> with us.")}</div>
      <p class="lede muted" data-reveal>A small café is never built alone. These are the partnerships and organizations connected to Burundi Star Coffee in published sources.</p>
    </div>
    <div class="pillars" data-reveal data-stagger>
      <div class="pillar"><span class="label muted">Local bakers</span><h3>The Purple Whisk &amp; Norimoto Bakery</h3><p class="muted">Our pastries are baked locally by these two Maine bakeries.</p></div>
      <div class="pillar"><span class="label muted">Women in coffee</span><h3>International Women’s Coffee Alliance</h3><p class="muted">Jocelyne serves as the USA representative of the IWCA’s Burundi chapter.</p></div>
      <div class="pillar"><span class="label muted">Small business</span><h3>Indus Fund &amp; cPort Credit Union</h3><p class="muted">A microloan from cPort Credit Union, backed by the Indus Fund for immigrant-owned businesses in Maine, helped fund coffee packaging equipment, as reported by Mainebiz.</p></div>
    </div>
  </div>
</section>

<section class="section section--cream" aria-labelledby="media-title">
  <div class="wrap split">
    <div class="stack-lg">
      <p class="eyebrow">Media &amp; events</p>
      <h2 id="media-title" class="d3">Writing a story, or planning a <em>gathering?</em></h2>
      <p class="lede">For interviews, photography, or community events, please call the café and ask for Jocelyne or André.</p>
      <p class="d2 num">${BIZ.phone}</p>
      <div class="row">${btn("visit.html", "Contact &amp; Visit")}</div>
    </div>
    <div data-clip>${plate("interior", { label: "Illustration of a warm café interior", seed: 18, ratio: "5 / 4" })}</div>
  </div>
</section>
`,
};
