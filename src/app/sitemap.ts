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
  // 2026-12-20: every page changed (official contact number replaced
  // site-wide, contact click tracking added, phone display unified,
  // civil-defense and residential titles aligned with their H1s).
  // 2026-12-19: every page changed (structured WhatsApp prefill
  // fields and neutral availability default render site-wide);
  // /services lost the معتمد title ending, /hamed-mohamed gained
  // its own share card, five service descriptions were rewritten.
  // 2026-12-21: fee separation line on six services, service form
  // preselect link and Saudi-time hours on service pages, share image
  // on /hamed-mohamed, form and click measurement split by target.
  // 2026-12-22: form links preselect the current service site-wide,
  // share image unified on services index and service pages, footer
  // hours deduplicated with Saudi time, building-license fee
  // separation line, nested service 404, search and menu aria state.
  const rebuildDate = "2026-12-23";
  const seventhUpdateDate = "2026-12-23";
  const services = getAllServices();

  // 2026-12-27: dated deadline notices added to the home page, the
  // fencing page and the deed-update page; only those three carry the
  // new date. The home URL is written without a trailing slash so it
  // matches the rendered canonical exactly.
  const deadlineNoticeDate = "2026-12-27";
  const deadlineNoticeSlugs = new Set(["land-fencing-license", "deed-update"]);
  const serviceUrls = services.map((service) => ({
    url: `${baseUrl}/services/${service.slug}`,
    lastModified: deadlineNoticeSlugs.has(service.slug)
      ? deadlineNoticeDate
      : seventhUpdateDate,
    changeFrequency: "weekly" as const,
    priority: 0.85,
  }));

  return [
    {
      url: baseUrl,
      lastModified: deadlineNoticeDate,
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
      lastModified: "2026-12-23",
      changeFrequency: "monthly" as const,
      priority: 0.7,
    },
    ...serviceUrls,
  ];
}
