import { BIZ, btn, orderBtn, split, plate } from "../layout.mjs";

// Items as listed on the café's own menu page and Square store. Prices are intentionally not shown
// here because published prices differ between sources; Square always shows the current price.
const MENU = [
  {
    id: "coffee", label: "Coffee & Espresso", art: ["cup", { size: 0.3 }], items: [
      ["Drip coffee", "Our house coffee, brewed fresh", "Hot"],
      ["Cold brew", "Slow-steeped and served over ice", "Iced"],
      ["Latte", "Espresso with steamed milk", "Hot or iced"],
      ["Cappuccino", "Espresso, steamed milk and foam", "Hot"],
    ],
  },
  {
    id: "chai", label: "Chai & Smoothies", art: ["cup", { size: 0.28, tilt: 0.3, ground: "light" }], items: [
      ["Chai latte", "Spiced tea with steamed milk", "Hot or iced"],
      ["Turmeric ginger chai latte", "Chai with turmeric and ginger", "Hot"],
      ["Smoothies", "Ask at the counter for today’s flavors", "Cold"],
    ],
  },
  {
    id: "kitchen", label: "Kitchen", art: ["food", { kind: "toast" }], items: [
      ["Avocado toast", "A café favorite since 2020", "All day"],
      ["Avocado salad", "Fresh avocado salad", "All day"],
      ["Sambousa", "Beef or veggie", "All day"],
      ["Panini", "Pressed and served warm", "All day"],
      ["Grilled cheese", "A warm classic", "All day"],
    ],
  },
  {
    id: "bakery", label: "Bakery", art: ["food", { kind: "croissant" }], items: [
      ["Croissant", "Baked locally", "Morning"],
      ["Cinnamon roll", "Baked locally", "Morning"],
    ],
    note: "Our pastries are baked locally by The Purple Whisk and Norimoto Bakery.",
  },
];

export default {
  slug: "cafe-menu",
  title: "Café & Menu",
  description: "The Burundi Star Coffee menu: drip coffee, espresso drinks, cold brew, chai, smoothies, avocado toast, sambousa, panini and local pastries in Portland, Maine.",
  body: `
<section class="hero hero--page" aria-labelledby="page-title">
  <div class="hero__art">${plate("interior", { label: "Illustration of a warm café interior with pendant lamps", seed: 33, ratio: "auto" })}</div>
  <div class="hero__content wrap">
    <p class="eyebrow">Café &amp; menu</p>
    <h1 id="page-title" class="d5" style="margin-top:22px"><span class="line"><span>Pull up</span></span><span class="line"><span>a <em>chair.</em></span></span></h1>
    <p class="lede">Coffee and espresso, chai, smoothies, and a small kitchen menu with a Burundian accent. Eat in, take out, or order ahead.</p>
    <div class="row">${orderBtn("Order Ahead on Square")}</div>
  </div>
</section>

<section class="section section--paper" aria-labelledby="menu-title">
  <div class="wrap stack-lg">
    <div class="split split--top">
      <div class="stack"><p class="eyebrow">The menu</p>${split("h2", "d3", "From the <em>counter</em>")}</div>
      <p class="muted" data-reveal>Menus change with the seasons. Current prices and today’s availability are always on our <a href="${BIZ.squareOrder}" target="_blank" rel="noopener">Square ordering page</a>.</p>
    </div>
    <div class="tabs" role="tablist" aria-label="Menu categories">
      ${MENU.map((g, i) => `<button class="tab" role="tab" type="button" id="tab-${g.id}" aria-controls="panel-${g.id}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}">${g.label.replace("&", "&amp;")}</button>`).join("")}
    </div>
    ${MENU.map((g, i) => `<div class="menu-group" role="tabpanel" id="panel-${g.id}" aria-labelledby="tab-${g.id}" tabindex="0"${i === 0 ? "" : " hidden"}>
      <div class="split split--wide-right split--top">
        ${plate(g.art[0], { label: `Illustration for ${g.label}`, seed: 50 + i, ratio: "5 / 4", opts: g.art[1] })}
        <div class="stack">
          <h3 class="d2">${g.label.replace("&", "&amp;")}</h3>
          <ul class="menu-items" style="grid-template-columns:1fr">${g.items.map(([n, d]) => `<li><span class="name">${n}</span><span class="muted small">${d}</span></li>`).join("")}</ul>
          ${g.note ? `<p class="notice">${g.note}</p>` : ""}
        </div>
      </div>
    </div>`).join("\n    ")}
  </div>
</section>

<section class="section" aria-labelledby="exp-title">
  <div class="wrap split split--wide-left">
    <div class="stack-lg">
      <p class="eyebrow">The experience</p>
      ${split("h2", "d3", "A small room|with a <em>wide</em> welcome.")}
      <div class="prose" data-reveal>
        <p class="lede">Burundi Star is a neighborhood café. Come for a morning coffee on the way to work, a sambousa at lunch, or an afternoon chai.</p>
        <p class="muted">Pickup orders are ready at the counter when you order ahead on Square. Delivery is available through Uber Eats.</p>
      </div>
      <div class="row" data-reveal>${orderBtn("Order Ahead")}${btn(BIZ.uberEats, "Uber Eats Delivery", { external: true })}</div>
    </div>
    <div class="grid" style="grid-template-columns:1fr 1fr">
      <div data-clip>${plate("food", { label: "Illustration of sambousa on a plate", seed: 61, ratio: "3 / 4", opts: { kind: "sambousa" } })}</div>
      <div data-clip class="offset-up" style="margin-top:60px">${plate("cup", { label: "Illustration of a latte", seed: 62, ratio: "3 / 4", opts: { size: 0.32 } })}</div>
    </div>
  </div>
</section>

<section class="section section--tight section--cream" aria-labelledby="diet-title">
  <div class="wrap wrap--narrow stack">
    <h2 id="diet-title" class="d2">Allergies or dietary needs?</h2>
    <p class="lede">Please ask at the counter or call <span class="num">${BIZ.phone}</span> before ordering. We’re happy to tell you what’s in each item.</p>
  </div>
</section>
`,
};
