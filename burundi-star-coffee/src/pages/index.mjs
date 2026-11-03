import { BIZ, btn, orderBtn, split, plate, figure, bag, hoursTable } from "../layout.mjs";
import { PRESS } from "./press.mjs";

export default {
  slug: "index",
  title: "Home",
  description:
    "Burundi Star Coffee is a woman-owned café at 261 St. John Street in Portland, Maine, pouring coffee from Burundi. Order ahead, buy bagged beans, or visit us.",
  ld: true,
  body: `
<section class="hero" aria-labelledby="hero-title">
  <div class="hero__art">${plate("ridges", { label: "Illustration of layered highland ridges at first light, evoking the coffee hills of northern Burundi", seed: 23, live: true, ratio: "auto" })}</div>
  <div class="hero__content wrap">
    <div class="hero__grid">
      <div>
        <p class="eyebrow">Coffee from Burundi · Portland, Maine</p>
        <h1 id="hero-title" class="d5" style="margin-top:22px"><span class="line"><span>From the hills</span></span><span class="line"><span>of <em>Ngozi</em> to</span></span><span class="line"><span>St. John Street.</span></span></h1>
        <p class="lede">A woman-owned café founded by Jocelyne Kamikazi, the daughter of a Burundian coffee farmer, and her husband André Nzeyimana. Coffee from home, poured for our Portland neighbors.</p>
        <div class="row">${orderBtn("Order Online")}${btn("our-coffee.html", "Shop Our Coffee")}</div>
      </div>
      <div class="coords" aria-label="From Ngozi province, Burundi, to Portland, Maine">
        <span><b>Ngozi Province</b>Northern Burundi</span>
        <span aria-hidden="true">↓</span>
        <span><b>261 St. John St.</b>Portland, Maine</span>
        <span>Est. ${BIZ.opened}</span>
      </div>
    </div>
  </div>
  <span class="scroll-cue" aria-hidden="true"></span>
</section>

<div class="marquee" aria-hidden="true"><div class="marquee__track">
  ${Array(2).fill(`<span>Murakaza neza</span><span>Ikawa from Burundi</span><span>Ngozi</span><span>Whole bean &amp; ground</span><span>Portland, Maine</span><span>Woman-owned</span>`).join("")}
</div></div>

<section class="section section--paper" aria-labelledby="intro-title">
  <div class="wrap split split--wide-right">
    <div class="frame" data-clip>${plate("interior", { label: "Illustration of a warm café interior with window light and pendant lamps", seed: 5, ratio: "4 / 5" })}</div>
    <div class="stack-lg">
      <p class="eyebrow">Welcome</p>
      ${split("h2", "d3", "A neighborhood café|with a <em>homeland</em>|in every cup.")}
      <div class="prose" data-reveal>
        <p class="lede">Burundi Star Coffee opened on St. John Street in ${BIZ.opened}. Our founders came to the United States from Burundi in 2006 and built a café around the coffee they grew up with.</p>
        <p>Stop in for drip coffee, espresso drinks, chai and smoothies, avocado toast, sambousa and panini, with pastries from local bakers. Or take a bag of our coffee home, whole bean or ground.</p>
      </div>
      <div class="row" data-reveal>${btn("our-story.html", "Read Our Story")}</div>
    </div>
  </div>
</section>

<section class="section" aria-labelledby="coffee-title">
  <div class="wrap stack-lg">
    <div class="split split--top">
      <div class="stack"><p class="eyebrow">Our coffee</p>${split("h2", "d3", "Burundi coffee,|bagged for <em>your</em> kitchen.")}</div>
      <p class="lede muted" data-reveal>Freshly roasted beans in 12 oz bags or 5 lb quantities. Choose whole bean or ground, regular or decaf. Pick up at the café or order through our Square store.</p>
    </div>
    <div class="products" data-reveal data-stagger>
      <a class="product" href="our-coffee.html" data-caffeine="Regular">
        <div class="product__media">${plate("beans", { label: "Illustration of roasted coffee beans", seed: 41, ratio: "4 / 5" })}${bag("Burundi<br>Single Origin", "Regular · 12 oz · 5 lb")}<span class="product__tag">Signature</span></div>
        <div class="product__body"><div class="product__top"><h3>Burundi Coffee</h3><span class="link">Details</span></div><ul class="specs"><li>12 oz</li><li>5 lb</li><li>Whole bean</li><li>Ground</li></ul></div>
      </a>
      <a class="product" href="our-coffee.html" data-caffeine="Decaf">
        <div class="product__media">${plate("beans", { label: "Illustration of roasted coffee beans", seed: 77, ratio: "4 / 5", opts: { sparse: true } })}${bag("Burundi<br>Decaf", "Decaffeinated · 12 oz · 5 lb", true)}<span class="product__tag">Decaf</span></div>
        <div class="product__body"><div class="product__top"><h3>Burundi Decaf</h3><span class="link">Details</span></div><ul class="specs"><li>12 oz</li><li>5 lb</li><li>Whole bean</li><li>Ground</li></ul></div>
      </a>
    </div>
  </div>
</section>

<section class="section section--espresso" aria-labelledby="heritage-title" style="overflow:hidden">
  <div class="wrap split split--wide-left">
    <div class="stack-lg">
      <p class="eyebrow">Heritage</p>
      ${split("h2", "d4", "A coffee farmer’s|<em>daughter.</em>")}
      <div class="prose" data-reveal>
        <p class="lede">Jocelyne grew up in Ngozi province in northern Burundi, where her father farmed coffee. She joined the family coffee business at fifteen.</p>
        <p class="muted">When coffee stopped paying enough to live on, her father had to give up farming. That loss became the reason for Burundi Star: a coffee company that could return better prices to growers back home.</p>
      </div>
      <div class="row" data-reveal>${btn("our-story.html", "The Full Story")}</div>
    </div>
    <div style="position:relative">
      <div data-parallax="12">${figure("cherries", { label: "Illustration of ripening coffee cherries on the branch", seed: 9, ratio: "4 / 5", caption: "Coffee cherries ripen red before harvest", note: "Artwork" })}</div>
    </div>
  </div>
</section>

<section class="section" aria-labelledby="sourcing-title">
  <div class="wrap stack-lg">
    <div class="split split--top">
      <div class="stack"><p class="eyebrow">Why it matters</p><h2 id="sourcing-title" class="d3">Coffee with a purpose <em>behind</em> it.</h2></div>
      <p class="muted" data-reveal>What we can tell you plainly, from our founders’ own words and published interviews.</p>
    </div>
    <div class="pillars" data-reveal data-stagger>
      <div class="pillar"><span class="label muted">Origin</span><h3>Coffee from Burundi</h3><p class="muted">Our coffee comes from Burundi, the country our founders call home.</p></div>
      <div class="pillar"><span class="label muted">Growers</span><h3>Better prices for farmers</h3><p class="muted">The café was started to build a coffee company that pays Burundian growers more for their work.</p></div>
      <div class="pillar"><span class="label muted">Community</span><h3>Women in coffee</h3><p class="muted">Jocelyne represents the Burundi chapter of the International Women’s Coffee Alliance in the USA.</p></div>
    </div>
    <div class="row">${btn("origin.html", "From Burundi to Your Cup")}</div>
  </div>
</section>

<section class="section section--cream" aria-labelledby="cafe-title">
  <div class="wrap split split--wide-right">
    <div class="grid" style="grid-template-columns:1fr 1fr;align-items:end">
      <div data-clip>${plate("cup", { label: "Illustration of a latte with rosetta art, seen from above", seed: 3, ratio: "3 / 4", opts: { ground: "light", size: 0.3 } })}</div>
      <div data-clip class="offset-up" style="margin-bottom:40px">${plate("food", { label: "Illustration of beef and veggie sambousa on a plate", seed: 8, ratio: "3 / 4", opts: { kind: "sambousa" } })}</div>
    </div>
    <div class="stack-lg">
      <p class="eyebrow">The café</p>
      ${split("h2", "d3", "Espresso, chai|&amp; <em>sambousa</em>.")}
      <p class="lede" data-reveal>Lattes and cappuccinos, cold brew, chai and turmeric ginger chai lattes, smoothies, avocado toast, panini and beef or veggie sambousa. Pastries are baked locally by The Purple Whisk and Norimoto Bakery.</p>
      <div class="row" data-reveal>${btn("cafe-menu.html", "See the Menu")}${orderBtn("Order Ahead")}</div>
    </div>
  </div>
</section>

<section class="section" aria-labelledby="press-title">
  <div class="wrap stack-lg">
    <div class="split split--top">
      <div class="stack"><p class="eyebrow">In the press</p><h2 id="press-title" class="d3">What Maine has <em>written</em>.</h2></div>
      <div class="stack" data-reveal><p class="muted">Coverage from local and regional publications. Read the reviews from our guests on <a href="${BIZ.yelp}" target="_blank" rel="noopener">Yelp</a> and <a href="${BIZ.tripadvisor}" target="_blank" rel="noopener">Tripadvisor</a>.</p></div>
    </div>
    <div class="press-strip" data-reveal data-stagger>
      ${PRESS.slice(0, 3).map((p) => `<a href="${p.url}" target="_blank" rel="noopener"><span class="label" style="color:var(--bronze)">${p.outlet}</span><span class="headline">${p.title}</span><span class="small muted">${p.date || "Read the article"} →<span class="sr-only"> (opens in a new tab)</span></span></a>`).join("")}
    </div>
    <div class="row">${btn("press.html", "All Press & Community")}</div>
  </div>
</section>

<section class="section section--paper" aria-labelledby="visit-title">
  <div class="wrap split split--top">
    <div class="stack-lg">
      <p class="eyebrow">Visit us</p>
      ${split("h2", "d3", "261 St. John Street,|<em>Portland.</em>")}
      <p class="status" aria-live="polite">Hours</p>
      ${hoursTable()}
      <p class="small muted">Hours can change seasonally. Call <a href="tel:${BIZ.tel}">${BIZ.phone}</a> to confirm.</p>
      <div class="row">${btn(BIZ.googleDirections, "Get Directions", { external: true })}${btn("visit.html", "Plan Your Visit")}</div>
    </div>
    <div data-clip>${plate("contour", { label: "Topographic line artwork with a marker for the café", seed: 14, ratio: "1 / 1", opts: { ground: "light", pin: [0.55, 0.48] } })}</div>
  </div>
</section>

<section class="cta-band section" aria-labelledby="cta-title">
  ${plate("pour", { label: "Line illustration of a pour-over coffee being brewed", seed: 2, live: true, ratio: "auto" })}
  <div class="wrap stack-lg">
    <p class="eyebrow">Order ahead</p>
    <h2 id="cta-title" class="d4">Skip the line.<br><em>Your cup is waiting.</em></h2>
    <div class="row">${orderBtn("Order on Square")}${btn(BIZ.uberEats, "Delivery via Uber Eats", { external: true })}</div>
  </div>
</section>
`,
};
