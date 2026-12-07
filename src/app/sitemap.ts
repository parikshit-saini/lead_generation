import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { services } from "@/content/services";
import { industries } from "@/content/industries";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const statics = ["", "/services", "/industries", "/how-it-works", "/lead-quality", "/pricing", "/about", "/contact", "/privacy", "/terms"];
  return [
    ...statics.map((p) => ({ url: `${site.url}${p}`, lastModified: now, priority: p === "" ? 1 : 0.7 })),
    ...services.map((s) => ({ url: `${site.url}/services/${s.slug}`, lastModified: now, priority: 0.8 })),
    ...industries.map((i) => ({ url: `${site.url}/industries/${i.slug}`, lastModified: now, priority: 0.8 })),
  ];
}

export const dynamic = "force-static";
