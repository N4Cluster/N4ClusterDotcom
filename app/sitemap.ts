import type { MetadataRoute } from "next";
import { siteConfig } from "@/content/site/settings";
import { resources } from "@/content/pages/resources";
import { restaurantProgramPages, restaurantProgramPath } from "@/content/legal/sms-restaurant-program-page";

const staticRoutes = [
  "",
  "/platform",
  "/solutions",
  "/how-it-works",
  "/integrations",
  "/pricing",
  "/roi-calculator",
  "/resources",
  "/about",
  "/mission",
  "/partners",
  "/contact",
  "/faq",
  "/careers",
  "/privacy",
  "/terms",
  "/sms",
  "/sms/deals",
  "/sms/orders",
  "/sms/verification",
  "/cookies",
  ...restaurantProgramPages.map((p) => restaurantProgramPath(p.slug)),
];

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url;

  /**
   * Derived from the same source the article route builds its params from, and
   * filtered on the same condition, so the sitemap can only ever advertise a
   * resource that actually renders. A hand-maintained list drifts into
   * advertising URLs that 404.
   */
  const resourceRoutes = resources
    .filter((resource) => resource.body && resource.body.length > 0)
    .map((resource) => ({ route: resource.href, lastModified: resource.date }));

  const allRoutes = [
    ...staticRoutes.map((route) => ({ route, lastModified: undefined })),
    ...resourceRoutes,
  ];

  // `lastModified` comes only from a real content date (articles). Static pages
  // omit it: the only value available is build time, which would claim every page
  // changed on every deploy. An absent value beats a uniformly false one.
  // changeFrequency/priority are ignored by Google; kept for other crawlers.
  return allRoutes.map(({ route, lastModified }) => ({
    url: `${base}${route}`,
    ...(lastModified && { lastModified }),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route.startsWith("/resources/") ? 0.6 : 0.8,
  }));
}
