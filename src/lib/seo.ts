import type { Metadata } from "next";
import { site } from "@/content/site";

type PageMeta = {
  title: string;
  description: string;
  path: string;
  noIndex?: boolean;
};

/** Absolute URL for a site path; keeps any sub-path in site.url (e.g. GitHub Pages /repo). */
export function absoluteUrl(path: string) {
  return `${site.url.replace(/\/+$/, "")}${path.startsWith("/") ? path : `/${path}`}`;
}

/** Builds consistent, unique metadata (canonical, Open Graph, Twitter) for a page. */
export function pageMetadata({ title, description, path, noIndex }: PageMeta): Metadata {
  const url = absoluteUrl(path);
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      url,
      title: `${title} | ${site.name}`,
      description,
      siteName: site.name,
      locale: site.locale,
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${site.name}`,
      description,
    },
    robots: noIndex ? { index: false, follow: true } : undefined,
  };
}
