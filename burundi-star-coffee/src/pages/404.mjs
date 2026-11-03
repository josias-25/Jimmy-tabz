import { btn, orderBtn, plate } from "../layout.mjs";

export default {
  slug: "404",
  title: "Page Not Found",
  description: "This page could not be found. Head back to Burundi Star Coffee.",
  body: `
<section class="hero hero--page" aria-labelledby="page-title">
  <div class="hero__art">${plate("beans", { label: "Illustration of coffee beans", seed: 404, ratio: "auto", opts: { sparse: true } })}</div>
  <div class="hero__content wrap">
    <p class="eyebrow">Error 404</p>
    <h1 id="page-title" class="d5" style="margin-top:22px"><span class="line"><span>This cup is</span></span><span class="line"><span><em>empty.</em></span></span></h1>
    <p class="lede">The page you’re looking for has moved or doesn’t exist.</p>
    <div class="row">${btn("./", "Back to Home")}${orderBtn("Order Online")}</div>
  </div>
</section>
`,
};
