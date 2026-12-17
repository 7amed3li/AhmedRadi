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
  // durations, specs). 2026-12-06: the building-license page gained the
  // verified Balady fee table and the developer page fixed two stale
  // language counts, and the renew-building-license page gained the
  // verified Balady renewal fee table. 2026-12-07: the
  // modify-building-license page gained the verified Balady modification
  // facts (service name, fee truth, 10-day duration, requirements).
  // 2026-12-10: the residential-to-commercial page gained the verified
  // Balady change-of-use facts (licence name, Code scope, occupancy
  // classes, ratios, setbacks, parking, fee truth, duration honesty).
  // Those pages carry the newer dates; the rest keep 2026-12-03.
  const rebuildDate = "2026-12-03";
  const guideUpdateDate = "2026-12-05";
  const guideUpdatedSlugs = new Set([
    "occupancy-certificate",
    "land-fencing-license",
  ]);
  const secondUpdateDate = "2026-12-06";
  const secondUpdatedSlugs = new Set(["building-license", "renew-building-license"]);
  const thirdUpdateDate = "2026-12-07";
  const thirdUpdatedSlugs = new Set(["modify-building-license"]);
  const fourthUpdateDate = "2026-12-10";
  const fourthUpdatedSlugs = new Set(["residential-to-commercial"]);
  // 2026-12-11: the deed-update page gained the verified Ministry of
  // Justice facts (service name, 3 request types, 6 steps, 4
  // requirements, 3 working days, fee honesty). Same day, the
  // cadastral-report page gained the verified Balady facts (3
  // requirements, 10-day stage, fee calculator, 3-year validity).
  const fifthUpdateDate = "2026-12-11";
  const fifthUpdatedSlugs = new Set(["deed-update", "cadastral-report"]);
  // 2026-12-17: home contact path rebuilt and four pages retitled
  // (occupancy, land-surveying, residential-to-commercial, renew meta).
  const sixthUpdateDate = "2026-12-17";
  const sixthUpdatedSlugs = new Set([
    "occupancy-certificate",
    "land-surveying",
    "residential-to-commercial",
    "renew-building-license",
  ]);
  const services = getAllServices();

  const serviceUrls = services.map((service) => ({
    url: `${baseUrl}/services/${service.slug}`,
    lastModified: sixthUpdatedSlugs.has(service.slug)
      ? sixthUpdateDate
      : fifthUpdatedSlugs.has(service.slug)
      ? fifthUpdateDate
      : fourthUpdatedSlugs.has(service.slug)
      ? fourthUpdateDate
      : thirdUpdatedSlugs.has(service.slug)
      ? thirdUpdateDate
      : secondUpdatedSlugs.has(service.slug)
        ? secondUpdateDate
        : guideUpdatedSlugs.has(service.slug)
          ? guideUpdateDate
          : rebuildDate,
    changeFrequency: "weekly" as const,
    priority: 0.85,
  }));

  return [
    {
      url: `${baseUrl}/`,
      lastModified: sixthUpdateDate,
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
      // The developer's page: created 2026-12-03, last content change
      // 2026-12-06 (two stale language counts fixed).
      url: `${baseUrl}/hamed-mohamed`,
      lastModified: "2026-12-06",
      changeFrequency: "monthly" as const,
      priority: 0.7,
    },
    ...serviceUrls,
  ];
}
