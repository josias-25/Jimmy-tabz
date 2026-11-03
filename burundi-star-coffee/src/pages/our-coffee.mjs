import { BIZ, btn, orderBtn, split, plate, bag } from "../layout.mjs";

const choice = (name, value, checked = false) =>
  `<label class="choice"><input type="radio" name="${name}" id="${name}-${value.toLowerCase().replace(/\W+/g, "-")}" value="${value}"${checked ? " checked" : ""}><span>${value}</span></label>`;

export default {
  slug: "our-coffee",
  title: "Our Coffee",
  description: "Buy Burundi Star coffee: freshly roasted Burundi beans in 12 oz bags or 5 lb quantities, whole bean or ground, regular or decaf. Pick up in Portland, Maine or order on Square.",
  body: `
<section class="hero hero--page" aria-labelledby="page-title">
  <div class="hero__art">${plate("beans", { label: "Illustration of roasted coffee beans", seed: 19, ratio: "auto", opts: { scale: 0.06 } })}</div>
  <div class="hero__content wrap">
    <p class="eyebrow">Our coffee</p>
    <h1 id="page-title" class="d5" style="margin-top:22px"><span class="line"><span>Burundi,</span></span><span class="line"><span><em>by the bag.</em></span></span></h1>
    <p class="lede">Freshly roasted coffee from Burundi in 12 oz bags or 5 lb quantities. Whole bean or ground, regular or decaf.</p>
    <div class="row">${orderBtn("Shop on Square")}</div>
  </div>
</section>

<section class="section" aria-labelledby="range-title">
  <div class="wrap stack-lg">
    <div class="split split--top">
      <div class="stack"><p class="eyebrow">The range</p>${split("h2", "d3", "Two coffees.|<em>Your</em> way.")}</div>
      <p class="lede muted" data-reveal>Choose regular or decaffeinated, then pick your size and grind. Current prices and roast details are shown at checkout in our Square store.</p>
    </div>

    <div class="products" data-reveal data-stagger>
      <article class="product" data-caffeine="Regular">
        <div class="product__media">${plate("beans", { label: "Illustration of roasted coffee beans", seed: 41, ratio: "4 / 5" })}${bag("Burundi<br>Single Origin", "Regular · 12 oz · 5 lb")}<span class="product__tag">Signature</span></div>
        <div class="product__body">
          <div class="product__top"><h3>Burundi Coffee</h3><span class="label muted">Regular</span></div>
          <p class="muted">Our everyday coffee from Burundi. Our first offering when the café opened was a medium roast from Mutambu, with notes of green apple, honey and toffee.</p>
          <ul class="specs"><li>12 oz bag</li><li>5 lb</li><li>Whole bean</li><li>Ground</li></ul>
          <div class="row" style="margin-top:8px">${orderBtn("Order Burundi Coffee")}</div>
        </div>
      </article>
      <article class="product" data-caffeine="Decaf">
        <div class="product__media">${plate("beans", { label: "Illustration of roasted coffee beans", seed: 77, ratio: "4 / 5", opts: { sparse: true } })}${bag("Burundi<br>Decaf", "Decaffeinated · 12 oz · 5 lb", true)}<span class="product__tag">Decaf</span></div>
        <div class="product__body">
          <div class="product__top"><h3>Burundi Decaf</h3><span class="label muted">Decaffeinated</span></div>
          <p class="muted">The same Burundi coffee for evenings and anyone skipping caffeine. Available in the same sizes and grinds.</p>
          <ul class="specs"><li>12 oz bag</li><li>5 lb</li><li>Whole bean</li><li>Ground</li></ul>
          <div class="row" style="margin-top:8px">${orderBtn("Order Burundi Decaf")}</div>
        </div>
      </article>
    </div>
  </div>
</section>

<section class="section section--char" aria-labelledby="config-title">
  <div class="wrap split split--top">
    <div class="stack-lg">
      <p class="eyebrow">Build your bag</p>
      <h2 id="config-title" class="d3">Choose, then <em>check out</em> on Square.</h2>
      <p class="muted">Pick your options here so you know what to select. Our Square store handles payment, pickup and shipping options securely.</p>
    </div>
    <form class="config" id="coffee-config" onsubmit="return false" aria-describedby="config-note">
      <fieldset><legend class="label">Caffeine</legend><div class="choices">${choice("caffeine", "Regular", true)}${choice("caffeine", "Decaf")}</div></fieldset>
      <fieldset><legend class="label">Grind</legend><div class="choices">${choice("grind", "Whole bean", true)}${choice("grind", "Ground")}</div></fieldset>
      <fieldset><legend class="label">Size</legend><div class="choices">${choice("size", "12 oz bag", true)}${choice("size", "5 lb")}</div></fieldset>
      <div class="config__summary">
        <div class="stack" style="gap:6px"><span class="label muted">Your selection</span><output id="config-output" for="caffeine-regular grind-whole-bean size-12-oz-bag" aria-live="polite">Regular · Whole bean · 12 oz bag</output></div>
        ${orderBtn("Continue to Square")}
      </div>
      <p id="config-note" class="small muted">You’ll confirm these options and see the current price on Square before paying.</p>
    </form>
  </div>
</section>

<section class="section section--paper" aria-labelledby="notes-title">
  <div class="wrap stack-lg">
    <div class="split split--top">
      <div class="stack"><p class="eyebrow">In the cup</p><h2 id="notes-title" class="d3">Our first coffee, <em>Mutambu.</em></h2></div>
      <p class="muted" data-reveal>When the café opened in March 2020, our first coffee was a medium roast from Mutambu, in Burundi. These were its tasting notes. Ask in the café about the coffee we’re pouring now.</p>
    </div>
    <div class="notes" data-reveal data-stagger>
      <div><span class="label muted">Note</span><b>Green apple</b></div>
      <div><span class="label muted">Note</span><b>Honey</b></div>
      <div><span class="label muted">Note</span><b>Toffee</b></div>
    </div>
  </div>
</section>

<section class="section" aria-labelledby="brew-title">
  <div class="wrap split split--wide-left">
    <div class="stack-lg">
      <p class="eyebrow">Brew at home</p>
      <h2 id="brew-title" class="d3">A simple guide to a <em>better cup.</em></h2>
      <p class="muted">General starting points that suit most medium-roast coffees. Adjust to taste.</p>
      <dl class="info-list">
        <div class="info-row"><dt>Pour-over</dt><dd>About 1 g coffee to 16 g water, medium-fine grind, water just off the boil. Aim for 3 to 4 minutes.</dd></div>
        <div class="info-row"><dt>French press</dt><dd>About 1 to 15, coarse grind. Steep 4 minutes, press slowly, pour right away.</dd></div>
        <div class="info-row"><dt>Drip machine</dt><dd>About 2 level tablespoons per 6 oz of water, medium grind.</dd></div>
        <div class="info-row"><dt>Storage</dt><dd>Keep beans sealed, cool and dark. Grind just before brewing if you can.</dd></div>
      </dl>
    </div>
    <div data-clip>${plate("pour", { label: "Line illustration of a pour-over brewer and carafe", seed: 4, ratio: "4 / 5" })}</div>
  </div>
</section>

<section class="section section--cream" aria-labelledby="pickup-title">
  <div class="wrap split">
    <div class="stack-lg">
      <p class="eyebrow">Pickup</p>
      <h2 id="pickup-title" class="d3">Order online, collect on <em>St. John Street.</em></h2>
      <p class="lede">Order through Square and pick up at ${BIZ.street}, Portland. Prefer to talk it through? Call us at <span class="num">${BIZ.phone}</span>.</p>
      <div class="row">${orderBtn("Order on Square")}${btn("visit.html", "Hours &amp; Directions")}</div>
    </div>
    <div data-clip>${plate("cup", { label: "Illustration of a latte with coffee beans", seed: 22, ratio: "5 / 4", opts: { ground: "light", beans: true, cx: 0.6 } })}</div>
  </div>
</section>
`,
};
