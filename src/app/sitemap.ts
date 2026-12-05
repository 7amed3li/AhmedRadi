import { MetadataRoute } from "next";
import { getAllServices } from "@/data/servicesData";
import { SITE_URL } from "@/config/officeConfig";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_URL.replace(/\/+$/, "");
  // Honest, stable lastmod: bump ONLY when page content actually changes.
  // Stamping "today" on every build teaches Google to distrust the sitemap.
  // 2026-12-03: every page was rebuilt in the 2-3 Dec redesign, font pass
  // and polish round. 2026-12-05: the occupancy-certificate and
  // land-fencing-license pages gained verified Balady figures (fees, fines,
  // durations, specs). Those two carry the newer date; the rest keep 2026-12-03.
  const rebuildDate = "2026-12-03";
  const guideUpdateDate = "2026-12-05";
  const guideUpdatedSlugs = new Set([
    "occupancy-certificate",
    "land-fencing-license",
  ]);
  const services = getAllServices();

  const serviceUrls = services.map((service) => ({
    url: `${baseUrl}/services/${service.slug}`,
    lastModified: guideUpdatedSlugs.has(service.slug)
      ? guideUpdateDate
      : rebuildDate,
    changeFrequency: "weekly" as const,
    priority: 0.85,
  }));

  return [
    {
      url: `${baseUrl}/`,
      lastModified: rebuildDate,
      changeFrequency: "weekly" as const,
      priority: 1.0,
    },
    {
      url: `${baseUrl}/services`,
      lastModified: rebuildDate,
      changeFrequency: "weekly" as const,
      priority: 0.9,
    },
    {
      // The developer's page: created 2026-12-03, its own honest lastmod.
      url: `${baseUrl}/hamed-mohamed`,
      lastModified: "2026-12-03",
      changeFrequency: "monthly" as const,
      priority: 0.7,
    },
    ...serviceUrls,
  ];
}
