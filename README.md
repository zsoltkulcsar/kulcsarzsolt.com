# kulcsarzsolt.com

Personal portfolio built with React and Vite.

## Development

Run `npm ci` and `npm run dev`. The page is in `src/pages/Home.jsx`; the screenshot-led
project showcase is in `src/components/ProjectShowcase.jsx` with its content in
`src/data/featuredProjects.js`. Contact links and retained career data live in
`src/data/portfolio.js`. Tokens and responsive styles are in `src/index.css`.
Local design notes are kept in the ignored `.tastemaker/` directory.
Pinned scrolling and chapter progress are managed by `src/hooks/usePortfolioScroll.js`.
The landing scene remains behind a single foreground surface; the white/cyan split
continues through projects, about, and contact. Scrolling uses the native browser
input, and reduced-motion mode uses ordinary document flow.

## Checks

Run `npm run lint`, `npm run build`, and `npm run test:e2e`.
First install the browser with `npx playwright install chromium`, or set
`PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH` to an existing Chromium executable.

Browser checks cover navigation, project image previews, contact destinations,
skip link, reduced motion, and layouts at 320, 390, 768, 1280, and 1920px.
They also check the pinned transition, return to the landing page, and reachable
controls on a short phone screen.

The page features Sift//Wire, Wiser, and FleetOps, using the user-supplied screenshots.
Images open in a native modal dialog, with original-resolution access. FleetOps'
AI optimisation is explicitly work in progress. Only verified repository links
are shown. Artwork provenance is in `public/projects/CREDITS.md`.
The previous CV destination and career data remain in the data file for future
use; the active page has no CV button or employment timeline.
