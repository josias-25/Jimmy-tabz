import { BIZ, btn, orderBtn, split, plate } from "../layout.mjs";

export default {
  slug: "order",
  title: "Order Online",
  description: "Order Burundi Star Coffee online: order ahead for pickup on Square, buy bagged Burundi coffee, or get delivery through Uber Eats in Portland, Maine.",
  body: `
<section class="hero hero--page" aria-labelledby="page-title">
  <div class="hero__art">${plate("cup", { label: "Illustration of a latte seen from above", seed: 101, ratio: "auto", opts: { size: 0.22, cx: 0.72, cy: 0.45, beans: true } })}</div>
  <div class="hero__content wrap">
    <p class="eyebrow">Order online</p>
    <h1 id="page-title" class="d5" style="margin-top:22px"><span class="line"><span>Ready when</span></span><span class="line"><span><em>you are.</em></span></span></h1>
    <p class="lede">Order coffee, food and bagged beans through our Square store, then pick up at ${BIZ.street}.</p>
    <div class="row">${orderBtn("Start Your Order")}<span class="small muted">Opens our Square store in a new tab</span></div>
  </div>
</section>

<section class="section section--cream" aria-labelledby="ways-title">
  <div class="wrap stack-lg">
    <div class="split split--top">
      <div class="stack"><p class="eyebrow">Ways to order</p>${split("h2", "d3", "Pick what <em>suits</em> you.")}</div>
      <p class="muted" data-reveal>Payments are handled securely by Square and Uber Eats. This website links to them and never handles your card details.</p>
    </div>
    <div class="ways" data-reveal data-stagger>
      <div class="way"><span class="label" style="color:var(--bronze-ink)">Pickup</span><h3>Order ahead on Square</h3><p class="muted">Drinks, food and pastries, ready at the counter.</p>${orderBtn("Order Pickup")}</div>
      <div class="way"><span class="label" style="color:var(--bronze-ink)">Bagged coffee</span><h3>Burundi beans to go</h3><p class="muted">12 oz bags or 5 lb, whole bean or ground, regular or decaf.</p>${btn("our-coffee.html", "Choose Your Coffee")}</div>
      <div class="way"><span class="label" style="color:var(--bronze-ink)">Delivery</span><h3>Uber Eats</h3><p class="muted">Delivered to your door in the Portland area.</p>${btn(BIZ.uberEats, "Order Delivery", { external: true })}</div>
    </div>
  </div>
</section>

<section class="section" aria-labelledby="how-title">
  <div class="wrap split">
    <div class="stack-lg">
      <p class="eyebrow">How pickup works</p>
      <h2 id="how-title" class="d3">Four steps to <em>your cup.</em></h2>
      <ol class="steps">
        <li><span>Open our <a href="${BIZ.squareOrder}" target="_blank" rel="noopener">Square ordering page</a>.</span></li>
        <li><span>Choose your drinks, food or bagged coffee and any options.</span></li>
        <li><span>Pay securely with Square and note your pickup time.</span></li>
        <li><span>Collect your order at the counter, ${BIZ.street}.</span></li>
      </ol>
      <p class="small muted">Questions about an order? Call <span class="num">${BIZ.phone}</span>.</p>
    </div>
    <div data-clip>${plate("pour", { label: "Line illustration of coffee being brewed", seed: 102, ratio: "4 / 5" })}</div>
  </div>
</section>
`,
};
