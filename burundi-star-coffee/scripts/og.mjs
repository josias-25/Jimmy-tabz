// Renders assets/img/og.png (1200×630 social share image) from the built homepage hero.
// Usage: node build.mjs && (cd site && python3 -m http.server 4173 &) && node scripts/og.mjs
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const { chromium } = require("playwright");
const b = await chromium.launch();
const pg = await b.newPage({ viewport: { width: 1200, height: 630 }, reducedMotion: "reduce" });
await pg.goto("http://localhost:4173/index.html", { waitUntil: "networkidle" });
await pg.addStyleTag({ content: ".site-header,.scroll-cue,.hero .lede,.hero .row,.coords{display:none!important}.hero{min-height:630px}.hero__content{padding-block:0 70px}" });
await pg.waitForTimeout(800);
await pg.screenshot({ path: new URL("../assets/img/og.png", import.meta.url).pathname });
await b.close();
console.log("wrote assets/img/og.png");
