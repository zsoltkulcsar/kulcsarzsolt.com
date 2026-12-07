// Project descriptions come from the user's brief and supplied screenshots.
// Keep planned optimisation separate from functionality already demonstrated.
export const featuredProjects = [
  {
    id: "sift-wire",
    name: "Sift//Wire",
    category: "Web research & synthesis",
    headline: "Web scraping with adaptive synthesis",
    description:
      "An automated web scraper and adaptive synthesiser that brings multiple sources into one research brief. It strips away boilerplate, synthesises the useful material, and lets feedback reshape source rankings and the next search.",
    capabilities: [
      "Web scraping",
      "Multi-source synthesis",
      "Adaptive ranking",
    ],
    focusLabel: "The feedback loop",
    focus:
      "Collect sources, extract the content, synthesise a brief, then refine what the crawler looks for next.",
    image: "/projects/sift-wire.png",
    width: 1825,
    height: 826,
    alt: "Sift/Wire research brief with cross-source synthesis and source-ranking controls",
  },
  {
    id: "wiser",
    name: "Wiser",
    category: "Personal knowledge & productivity",
    headline: "A second brain with an AI assistant",
    description:
      "A workspace for notes, tasks, and day-to-day work, with an AI assistant helping to capture notes, summarise information, and support what comes next. The focus is putting personal knowledge to use alongside everyday planning.",
    capabilities: ["AI note taking", "Summarisation", "Tasks & planning"],
    focusLabel: "The assistant’s role",
    focus:
      "Help capture and condense information inside the workspace where notes and daily work already live.",
    image: "/projects/wiser.png",
    width: 1896,
    height: 877,
    alt: "Wiser demo workspace showing an AI daily summary, schedule, and task planning",
  },
  {
    id: "fleetops",
    name: "FleetOps",
    category: "Fleet management & operations",
    headline: "Fleet management, from office to driver",
    description:
      "A fleet-management platform for coordinating people, vehicles, planning, and daily operations. It brings an office application and a driver PWA together through a modular .NET API.",
    capabilities: [
      "People & vehicles",
      "Operational planning",
      "Office & driver apps",
    ],
    focusLabel: "AI optimisation · In progress",
    focus:
      "I’m working on AI optimisation aimed at reducing fuel and travel costs and putting idle vehicles to better use.",
    inProgress: true,
    source: "https://github.com/zsoltkulcsar/fleetops",
    image: "/projects/fleetops.png",
    width: 1888,
    height: 880,
    alt: "FleetOps office application showing driver capacity, people, vehicle assignments, and document status with demo data",
  },
];
