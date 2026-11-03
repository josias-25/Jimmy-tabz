import { btn, plate } from "../layout.mjs";

// [category, art, opts, ratio, caption]. Each frame is an original artwork slot; add `photo` paths in
// a later pass once the café's own photography is supplied (see README "Replacing artwork with photos").
const FRAMES = [
  ["drinks", "cup", { size: 0.3 }, "4 / 5", "Latte with rosetta"],
  ["landscapes", "ridges", null, "16 / 10", "Highlands at first light"],
  ["beans", "beans", null, "1 / 1", "Roasted beans"],
  ["cafe", "interior", null, "4 / 3", "Window light in the café"],
  ["food", "food", { kind: "sambousa" }, "4 / 5", "Beef & veggie sambousa"],
  ["preparation", "pour", null, "3 / 4", "Pour-over in progress"],
  ["beans", "cherries", null, "4 / 5", "Cherries on the branch"],
  ["drinks", "cup", { ground: "light", size: 0.26, tilt: 0.4 }, "1 / 1", "Afternoon chai latte"],
  ["food", "food", { kind: "toast" }, "1 / 1", "Avocado toast"],
  ["landscapes", "contour", null, "4 / 5", "Hills of the north, in contour"],
  ["cafe", "interior", null, "3 / 4", "Pendant lamps over the counter"],
  ["food", "food", { kind: "croissant" }, "4 / 3", "Croissant from a local bakery"],
  ["beans", "beans", { sparse: true, scale: 0.1 }, "16 / 10", "A handful, up close"],
  ["preparation", "pour", null, "1 / 1", "The bloom"],
  ["drinks", "cup", { size: 0.34, art: "none" }, "4 / 5", "Drip coffee, black"],
  ["landscapes", "ridges", null, "3 / 4", "Ridge after ridge"],
];
const CATS = [["all", "All"], ["drinks", "Coffee drinks"], ["beans", "Beans"], ["cafe", "Café"], ["food", "Food & pastries"], ["preparation", "Preparation"], ["landscapes", "Landscapes"]];

export default {
  slug: "gallery",
  title: "Gallery",
  description: "A visual gallery of Burundi Star Coffee: coffee drinks, beans, the café, food and pastries, coffee preparation and the landscapes of Burundi.",
  body: `
<section class="section" style="padding-top:clamp(140px,16vw,220px)" aria-labelledby="page-title">
  <div class="wrap stack-lg">
    <div class="split split--top">
      <div class="stack"><p class="eyebrow">Gallery</p><h1 id="page-title" class="d4"><span class="line"><span>Frames from</span></span><span class="line"><span><em>the counter</em> &amp; the hills.</span></span></h1></div>
      <div class="stack">
        <p class="lede muted">Coffee drinks, beans, the café, food, preparation and the landscapes of Burundi. Select any frame to view it larger, then use the arrow keys or swipe.</p>
        <p class="notice">These frames are original illustrations made for this site. They will be replaced with photographs of the café as they are supplied.</p>
      </div>
    </div>
    <div class="row" style="justify-content:space-between">
      <div class="filters" role="group" aria-label="Filter gallery">${CATS.map(([k, l], i) => `<button class="tab" type="button" data-filter="${k}" aria-pressed="${i === 0}">${l.replace("&", "&amp;")}</button>`).join("")}</div>
      <span id="gallery-count" class="small muted" aria-live="polite">${FRAMES.length} of ${FRAMES.length} frames</span>
    </div>
    <div class="masonry">
      ${FRAMES.map(([cat, art, opts, ratio, cap], i) => `<button class="tile" type="button" data-cat="${cat}" data-caption="${cap.replace("&", "&amp;")}" aria-label="View larger: ${cap.replace("&", "&amp;")}">${plate(art, { label: cap, seed: 200 + i * 7, ratio, opts })}<span class="tile__cap" aria-hidden="true"><span>${cap.replace("&", "&amp;")}</span><span>${CATS.find((c) => c[0] === cat)[1].replace("&", "&amp;")}</span></span></button>`).join("\n      ")}
    </div>
  </div>
</section>

<dialog class="lightbox" id="lightbox" aria-label="Gallery viewer">
  <div class="lightbox__inner">
    <div class="lightbox__media">${plate("cup", { label: "", seed: 1, ratio: "16 / 10" })}</div>
    <div class="lightbox__bar">
      <div class="stack" style="gap:2px"><span id="lightbox-caption" class="d1"></span><span id="lightbox-count" class="small muted num"></span></div>
      <div class="lightbox__nav">
        <button class="icon-btn" type="button" data-lb="prev" aria-label="Previous frame">←</button>
        <button class="icon-btn" type="button" data-lb="next" aria-label="Next frame">→</button>
        <button class="icon-btn" type="button" data-lb="close" aria-label="Close viewer">✕</button>
      </div>
    </div>
  </div>
</dialog>

<section class="section section--paper section--tight" aria-labelledby="share-title">
  <div class="wrap split">
    <h2 id="share-title" class="d3">Have a photo from your visit?</h2>
    <div class="stack"><p class="lede">We’d love to see it. Show us next time you’re in, and ask if we can share it here.</p><div class="row">${btn("visit.html", "Plan a Visit")}</div></div>
  </div>
</section>
`,
};
