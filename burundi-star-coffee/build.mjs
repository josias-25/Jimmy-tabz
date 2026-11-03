// Builds the static site into ./site. Run: node build.mjs
// Output is plain HTML/CSS/JS and can be uploaded to any static host or WordPress theme folder.
import { mkdirSync, writeFileSync, cpSync, rmSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { page, SITE_URL, STAR } from "./src/layout.mjs";

const here = dirname(fileURLToPath(import.meta.url));
const out = join(here, "site");
const PAGES = ["index", "our-story", "our-coffee", "cafe-menu", "origin", "gallery", "visit", "order", "press", "404"];

rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
cpSync(join(here, "assets"), join(out, "assets"), { recursive: true });

const favicon = STAR().replace("<svg", '<svg xmlns="http://www.w3.org/2000/svg"').replace('stroke="currentColor"', 'stroke="#b48d57"').replace('<circle cx="24" cy="24" r="22.5"', '<rect width="48" height="48" rx="10" fill="#120d0a"/><circle cx="24" cy="24" r="22.5"');
writeFileSync(join(out, "assets/img/favicon.svg"), favicon);

for (const slug of PAGES) {
  const mod = (await import(`./src/pages/${slug}.mjs`)).default;
  writeFileSync(join(out, `${slug}.html`), page(mod));
  if (slug === "index") writeFileSync(join(here, "preview-index.html"), page({ ...mod, fragment: true }));
}

const today = new Date().toISOString().slice(0, 10);
writeFileSync(
  join(out, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${PAGES.filter((p) => p !== "404")
    .map((p) => `  <url><loc>${SITE_URL}/${p === "index" ? "" : p + ".html"}</loc><lastmod>${today}</lastmod></url>`)
    .join("\n")}\n</urlset>\n`
);
writeFileSync(join(out, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`);
if (!existsSync(join(out, "assets/img/og.png"))) console.warn("note: assets/img/og.png missing — run node scripts/og.mjs");
console.log(`built ${PAGES.length} pages → ${out}`);
