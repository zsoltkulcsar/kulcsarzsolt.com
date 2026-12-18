import { independentAiProjects } from "./aiProjects.js";

export const siteOrigin = "https://kulcsarzsolt.vercel.app";

export const pages = [
  {
    path: "/",
    title: "Kulcsár Zsolt | .NET & Backend Engineer",
    description: "Kulcsár Zsolt is a .NET engineer working in C#, backend systems, web development, and AI engineering. Explore selected projects and case studies.",
    type: "website",
  },
  {
    path: "/projects/fleetops",
    title: "FleetOps case study | Kulcsár Zsolt",
    description: "How FleetOps connects an office web app and an offline-capable driver PWA through a modular .NET API. Explore workflows, architecture, trade-offs, and testing.",
    type: "article",
  },
  {
    path: "/projects/fleetops/ai",
    title: "FleetOps AI roadmap | Kulcsár Zsolt",
    description: "Six FleetOps AI designs, from cited document search and dispatcher assistance to driver voice reporting and route optimisation.",
    type: "article",
  },
  ...independentAiProjects.map(({ id, name, summary }) => ({
    path: `/projects/${id}`,
    title: `${name} | Kulcsár Zsolt`,
    description: summary,
    type: "article",
  })),
];

export function getPageMetadata(pathname) {
  const path = pathname.replace(/\/+$/, "") || "/";
  return pages.find((page) => page.path === path) ?? pages[0];
}

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[character]);
}

export function renderPageMetadata(page) {
  const title = escapeHtml(page.title);
  const description = escapeHtml(page.description);
  const url = escapeHtml(new URL(page.path, siteOrigin).href);
  const image = `${siteOrigin}/share-card.jpg`;
  const imageAlt = "Kulcsár Zsolt, .NET & backend engineer";

  return `
    <title data-page-meta>${title}</title>
    <meta data-page-meta name="description" content="${description}" />
    <link data-page-meta rel="canonical" href="${url}" />
    <meta data-page-meta property="og:type" content="${page.type}" />
    <meta data-page-meta property="og:site_name" content="Kulcsár Zsolt" />
    <meta data-page-meta property="og:title" content="${title}" />
    <meta data-page-meta property="og:description" content="${description}" />
    <meta data-page-meta property="og:url" content="${url}" />
    <meta data-page-meta property="og:image" content="${image}" />
    <meta data-page-meta property="og:image:type" content="image/jpeg" />
    <meta data-page-meta property="og:image:width" content="1200" />
    <meta data-page-meta property="og:image:height" content="630" />
    <meta data-page-meta property="og:image:alt" content="${escapeHtml(imageAlt)}" />
    <meta data-page-meta name="twitter:card" content="summary_large_image" />
    <meta data-page-meta name="twitter:title" content="${title}" />
    <meta data-page-meta name="twitter:description" content="${description}" />
    <meta data-page-meta name="twitter:image" content="${image}" />
    <meta data-page-meta name="twitter:image:alt" content="${escapeHtml(imageAlt)}" />
  `.trim();
}
