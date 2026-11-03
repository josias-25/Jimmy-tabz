import { BIZ, btn, orderBtn, split, plate } from "../layout.mjs";

const GENERAL = `<span class="badge">About Burundi coffee</span>`;
const OURS = `<span class="badge badge--ours">Burundi Star Coffee</span>`;

const stage = (n, art, artOpts, label, badge, title, body) => `
  <article class="stage">
    <div class="stage__media">${plate(art, { label, seed: 90 + n, ratio: "5 / 4", opts: artOpts })}</div>
    <div class="stage__copy stack">
      <span class="stage__step" aria-hidden="true">${String(n).padStart(2, "0")}</span>
      ${badge}
      <h3 class="d3">${title}</h3>
      <div class="prose muted">${body}</div>
    </div>
  </article>`;

export default {
  slug: "origin",
  title: "From Burundi to Your Cup",
  description: "The journey of Burundi coffee from smallholder farms and washing stations in the highlands to your cup at Burundi Star Coffee in Portland, Maine.",
  body: `
<section class="hero" aria-labelledby="page-title">
  <div class="hero__art">${plate("ridges", { label: "Illustration of layered highland ridges at dawn", seed: 58, live: true, ratio: "auto" })}</div>
  <div class="hero__content wrap">
    <p class="eyebrow">From Burundi to your cup</p>
    <h1 id="page-title" class="d5" style="margin-top:22px"><span class="line"><span>A long road</span></span><span class="line"><span>for a <em>short</em> pour.</span></span></h1>
    <p class="lede">Follow coffee from the highlands of Burundi, through harvest, washing, drying and roasting, to the cup on our counter in Portland.</p>
  </div>
  <span class="scroll-cue" aria-hidden="true"></span>
</section>

<section class="section section--tight section--char" aria-labelledby="key-title">
  <div class="wrap stack">
    <h2 id="key-title" class="sr-only">How to read this page</h2>
    <div class="row">${GENERAL}<span class="small muted">General background on coffee in Burundi, not specific to our supply.</span></div>
    <div class="row">${OURS}<span class="small muted">What Burundi Star Coffee does and has said publicly.</span></div>
  </div>
</section>

<section class="section" style="padding-top:0" aria-labelledby="land-title">
  <div class="wrap">
    <h2 id="land-title" class="sr-only">The journey, stage by stage</h2>
    <div class="journey">
      ${stage(1, "contour", { pin: [0.5, 0.45] }, "Topographic artwork of hills", GENERAL, "The <em>land</em>",
        `<p>Burundi is a small, landlocked country in East Africa, bordered by Rwanda, Tanzania and the Democratic Republic of the Congo, with Lake Tanganyika to the southwest. Much of the country is hilly highland.</p><p>Arabica coffee, much of it of the Bourbon variety, grows there at high elevation. The northern provinces, including Ngozi and Kayanza, are well known for coffee.</p>`)}
      ${stage(2, "cherries", null, "Illustration of ripening coffee cherries", GENERAL, "The <em>growers</em>",
        `<p>Coffee in Burundi is grown mainly by smallholder farmers, many tending small plots on family land. Coffee was introduced during the colonial period and has long been one of the country’s most important exports.</p><p>Cherries are picked by hand as they ripen and carried to collection points and washing stations.</p>`)}
      ${stage(3, "beans", { sparse: true, scale: 0.09 }, "Illustration of coffee beans", GENERAL, "Washing &amp; <em>drying</em>",
        `<p>Most Burundian coffee is fully washed. At washing stations the cherries are sorted, the fruit is removed, and the beans are fermented and washed before drying.</p><p>Beans are typically dried on raised beds in the sun and sorted by hand, then milled and prepared for export.</p>`)}
      ${stage(4, "pour", null, "Line illustration of coffee being brewed", OURS, "Roasted &amp; <em>bagged</em>",
        `<p>Burundi Star sells freshly roasted coffee from Burundi in 12 oz bags and 5 lb quantities, whole bean or ground, regular or decaf.</p><p>The café has bagged its own coffee, by hand at first and later with a packaging machine funded through a Maine microloan. Our founders have shared a long-term goal of buying directly from growers in Burundi.</p>`)}
      ${stage(5, "cup", { size: 0.3 }, "Illustration of a latte", OURS, "Your <em>cup</em>",
        `<p>It ends here, at 261 St. John Street in Portland: a drip coffee, a latte, or a bag to take home. Every cup supports a business built to return better prices to the people who grow coffee in Burundi.</p>`)}
    </div>
  </div>
</section>

<section class="section section--espresso" aria-labelledby="culture-title">
  <div class="wrap split split--wide-left">
    <div class="stack-lg">
      ${GENERAL}
      ${split("h2", "d3", "Coffee, drums|&amp; <em>daily life.</em>")}
      <div class="prose" data-reveal>
        <p class="lede">Coffee supports a great many rural families in Burundi, and the harvest shapes the rhythm of the year on the hills.</p>
        <p class="muted">Burundi is also known around the world for the ritual dance of the royal drum, recognized by UNESCO as part of humanity’s intangible cultural heritage. We share that pride in every cup we pour.</p>
      </div>
    </div>
    <div class="facts" data-reveal data-stagger>
      <div><span class="label muted">Continent</span><b>East Africa</b></div>
      <div><span class="label muted">Species</span><b>Arabica</b></div>
      <div><span class="label muted">Common variety</span><b>Bourbon</b></div>
      <div><span class="label muted">Typical process</span><b>Fully washed</b></div>
      <div><span class="label muted">Coffee regions</span><b>Ngozi, Kayanza</b></div>
      <div><span class="label muted">Language</span><b>Kirundi</b></div>
    </div>
  </div>
</section>

<section class="section section--paper" aria-labelledby="next-title">
  <div class="wrap split">
    <div class="stack-lg">
      ${OURS}
      <h2 id="next-title" class="d3">Taste where it <em>comes from.</em></h2>
      <p class="lede">Try a cup in the café or take a bag of Burundi coffee home.</p>
      <div class="row">${orderBtn("Order Online")}${btn("our-coffee.html", "Shop Our Coffee")}</div>
    </div>
    <div data-clip>${plate("ridges", { label: "Illustration of highlands at dawn", seed: 71, ratio: "16 / 10" })}</div>
  </div>
</section>
`,
};
