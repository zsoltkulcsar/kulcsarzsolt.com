import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { render } from "../dist-ssr/entry-server.js";
import { pages, renderPageMetadata, siteOrigin } from "../src/data/siteMetadata.js";

const dist = "dist";
const template = await readFile(join(dist, "index.html"), "utf8");
const headSlot = /<!-- page-metadata -->[\s\S]*?<!-- \/page-metadata -->/;
const bodySlot = '<div id="root"></div>';

if (!headSlot.test(template) || !template.includes(bodySlot)) {
  throw new Error("The client HTML template is missing its pre-render slots.");
}

for (const page of pages) {
  const body = render(page.path);
  if (!body.includes("<h1")) throw new Error(`No page content at ${page.path}`);

  const output = page.path === "/" ? "index.html" : `${page.path.slice(1)}.html`;
  const destination = join(dist, output);
  const html = template
    .replace(headSlot, () => renderPageMetadata(page))
    .replace(bodySlot, () => `<div id="root">${body}</div>`);

  await mkdir(dirname(destination), { recursive: true });
  await writeFile(destination, html);
  console.log(`Pre-rendered ${page.path}`);
}

const locations = pages.map(({ path }) => `  <url><loc>${new URL(path, siteOrigin).href}</loc></url>`);
await writeFile(
  join(dist, "sitemap.xml"),
  [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...locations,
    "</urlset>",
    "",
  ].join("\n"),
);
await writeFile(join(dist, "robots.txt"), `User-agent: *\nAllow: /\nSitemap: ${siteOrigin}/sitemap.xml\n`);
