import type { MetadataRoute } from "next";

const BASE = "https://the-creative-brain-academy.vercel.app";

const HIGH_PRIORITY = new Set([
  "/admissions",
  "/contact",
  "/about",
  "/academics/courses",
  "/academics/curriculum",
  "/academics/achievements",
  "/achievements",
  "/facilities",
  "/facilities/sports",
  "/facilities/infrastructure",
  "/mandatory-disclosure",
  "/results",
]);

const ROUTES = [
  "",
  "/about",
  "/about/director-message",
  "/about/co-director-message",
  "/about/principal-message",
  "/about/alumni",
  "/about/faculty",
  "/about/history",
  "/about/reviews",
  "/about/vision-mission",
  "/academics/courses",
  "/academics/curriculum",
  "/academics/achievements",
  "/academics/assessment-examination",
  "/academics/calendar",
  "/academics/fee-structure",
  "/academics/suggestions-to-parents",
  "/achievements",
  "/achievements/academic",
  "/achievements/sports",
  "/achievements/others",
  "/admissions",
  "/contact",
  "/events-news",
  "/facilities",
  "/facilities/infrastructure",
  "/facilities/sports",
  "/facilities/well-equipped-labs",
  "/facilities/auditorium",
  "/facilities/creative-corner",
  "/facilities/others",
  "/facilities/library",
  "/facilities/computer-lab",
  "/facilities/smart-classes",
  "/facilities/smart-school-software",
  "/facilities/wifi-campus",
  "/facilities/cctv-surveillance",
  "/facilities/conveyance",
  "/facilities/counseling",
  "/gallery/photos",
  "/gallery/videos",
  "/mandatory-disclosure",
  "/results",
];

const LAST_MODIFIED = "2026-12-30";

export default function sitemap(): MetadataRoute.Sitemap {
  return ROUTES.map((route) => ({
    url: `${BASE}${route}`,
    lastModified: LAST_MODIFIED,
    changeFrequency:
      route === "" || route === "/events-news" || route === "/admissions"
        ? "weekly"
        : "monthly",
    priority:
      route === ""
        ? 1
        : HIGH_PRIORITY.has(route)
        ? 0.9
        : route.split("/").length === 2
        ? 0.8
        : 0.7,
  }));
}
