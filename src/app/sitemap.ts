import type { MetadataRoute } from "next";

const BASE = "https://the-creative-brain-academy.vercel.app";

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

export default function sitemap(): MetadataRoute.Sitemap {
  return ROUTES.map((route) => ({
    url: `${BASE}${route}`,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route.split("/").length === 2 ? 0.8 : 0.6,
  }));
}
