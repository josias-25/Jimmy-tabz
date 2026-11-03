import { BIZ, btn, orderBtn, split, plate, figure } from "../layout.mjs";

export default {
  slug: "our-story",
  title: "Our Story",
  description: "How Jocelyne Kamikazi, a coffee farmer’s daughter from Ngozi, Burundi, and her husband André Nzeyimana opened Burundi Star Coffee in Portland, Maine.",
  body: `
<section class="hero hero--page" aria-labelledby="page-title">
  <div class="hero__art">${plate("cherries", { label: "Illustration of coffee cherries on the branch", seed: 12, ratio: "auto" })}</div>
  <div class="hero__content wrap">
    <p class="eyebrow">Our story</p>
    <h1 id="page-title" class="d5" style="margin-top:22px"><span class="line"><span>Raised among</span></span><span class="line"><span><em>coffee trees.</em></span></span></h1>
    <p class="lede">Burundi Star Coffee is owned and run by Jocelyne Kamikazi and her husband, André Nzeyimana. This is how a family coffee story from northern Burundi found its way to Portland, Maine.</p>
  </div>
</section>

<section class="section section--paper" aria-labelledby="roots-title">
  <div class="wrap split split--wide-right">
    <div class="frame" data-clip>${plate("contour", { label: "Topographic artwork suggesting the hills of Ngozi province", seed: 6, ratio: "4 / 5", opts: { ground: "light", pin: [0.48, 0.42] } })}</div>
    <div class="stack-lg">
      <p class="eyebrow">Ngozi, Burundi</p>
      ${split("h2", "d3", "The daughter of a|<em>coffee farmer.</em>")}
      <div class="prose" data-reveal>
        <p class="lede">Jocelyne was born in Ngozi province, in the north of Burundi, where her father grew coffee. She joined the family’s coffee business when she was fifteen.</p>
        <p>Over time, coffee stopped paying enough. Her father, like many growers, had to give up farming because the prices were too low. Jocelyne carried that experience with her, and it became the reason Burundi Star exists.</p>
      </div>
    </div>
  </div>
</section>

<section class="section section--paper" style="padding-top:0" aria-labelledby="journey-title">
  <div class="wrap wrap--narrow stack-lg">
    <div class="stack"><p class="eyebrow">The road to St. John Street</p><h2 id="journey-title" class="d3">A timeline</h2></div>
    <div style="position:relative"><span class="timeline__progress" aria-hidden="true"></span><ol class="timeline">
      <li data-reveal><span class="when">Childhood</span><h3>Growing up in coffee country</h3><p class="muted">Jocelyne grows up in Ngozi province, the daughter of a coffee farmer, and starts working in the family coffee business at fifteen.</p></li>
      <li data-reveal><span class="when">2006</span><h3>A new home in New England</h3><p class="muted">Jocelyne and André come to the United States from Burundi. After a short time in New Hampshire, they settle in Maine.</p></li>
      <li data-reveal><span class="when">Studies &amp; work</span><h3>Building the skills</h3><p class="muted">Jocelyne begins in the business program at Southern Maine Community College and earns a degree in business management from the University of Southern Maine. Before the café, she works as a translator at Maine Medical Center.</p></li>
      <li data-reveal><span class="when">Inspiration</span><h3>A model from next door</h3><p class="muted">Meeting Mike Mwenedata, co-owner of Rwanda Bean, shows Jocelyne what an East African coffee business in Maine could look like.</p></li>
      <li data-reveal><span class="when">March 2020</span><h3>Burundi Star Coffee opens</h3><p class="muted">The café opens at 261 St. John Street in Portland. Days later, it has to close because of the COVID-19 outbreak.</p></li>
      <li data-reveal><span class="when">June 2020</span><h3>Doors open again</h3><p class="muted">The café reopens in early June, serving coffee, espresso drinks and food to a growing neighborhood following.</p></li>
      <li data-reveal><span class="when">Growing</span><h3>Bagging our own coffee</h3><p class="muted">A microloan from cPort Credit Union, backed by the Indus Fund, helps pay for a coffee packaging machine. Until then, Jocelyne was bagging coffee by hand.</p></li>
    </ol></div>
  </div>
</section>

<section class="section section--espresso" aria-labelledby="mission-title">
  <div class="wrap split split--wide-left">
    <div class="stack-lg">
      <p class="eyebrow">The mission</p>
      ${split("h2", "d4", "Better prices|for the people|who <em>grow it.</em>")}
      <div class="prose" data-reveal>
        <p class="lede">Jocelyne and André started Burundi Star to build a coffee company that pays coffee farmers in Burundi more for their harvest, so that families like Jocelyne’s can keep growing coffee.</p>
        <p class="muted">The founders have spoken about their long-term goal of buying directly from growers in Burundi. Jocelyne also serves as the USA representative of the Burundi chapter of the International Women’s Coffee Alliance, which supports women working across the coffee chain.</p>
      </div>
    </div>
    <div data-parallax="10">${figure("ridges", { label: "Illustration of highland ridges at dawn", seed: 44, ratio: "4 / 5", caption: "The highlands of northern Burundi", note: "Artwork" })}</div>
  </div>
</section>

<section class="section" aria-labelledby="today-title">
  <div class="wrap split">
    <div data-clip>${plate("interior", { label: "Illustration of the café interior", seed: 27, ratio: "5 / 4" })}</div>
    <div class="stack-lg">
      <p class="eyebrow">Today</p>
      <h2 id="today-title" class="d3">A woman-owned café on <em>St. John Street.</em></h2>
      <p class="lede muted" data-reveal>Come in for a cup and a sambousa, take home a bag of coffee from Burundi, and say hello.</p>
      <div class="row" data-reveal>${btn("visit.html", "Visit the Café")}${orderBtn("Order Online")}</div>
    </div>
  </div>
</section>

<section class="section section--tight section--char" aria-labelledby="sources-title">
  <div class="wrap wrap--narrow stack">
    <h2 id="sources-title" class="label" style="color:var(--bronze)">Sources for this page</h2>
    <ol class="sources muted">
      <li><a href="https://www.burundistarcoffee.com/about/" target="_blank" rel="noopener">About the Owner, burundistarcoffee.com</a></li>
      <li><a href="https://www.pressherald.com/2020/08/24/run-eat-at-burundi-star-coffee-you-wont-question-whether-the-avocado-toast-is-worth-it/" target="_blank" rel="noopener">Portland Press Herald, August 24, 2020</a></li>
      <li><a href="https://mainebiz.biz/article/lending-a-hand-new-maine-microloan-program-supports-immigrant-owned-small-businesses/" target="_blank" rel="noopener">Mainebiz, microloan program feature</a></li>
      <li><a href="https://www.smccme.edu/spotlight-meet-jocelyne-kamikazi/" target="_blank" rel="noopener">Southern Maine Community College alumni spotlight</a></li>
      <li><a href="https://x.com/themainemag/status/1273975107371892736" target="_blank" rel="noopener">Maine Magazine Q&amp;A, June 2020</a></li>
    </ol>
  </div>
</section>
`,
};
