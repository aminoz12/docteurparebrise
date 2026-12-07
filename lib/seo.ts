import type { Metadata } from "next";
import { siteConfig } from "./siteConfig";

/**
 * Absolute, canonical URL for a site path. Always ends with a trailing slash
 * (next.config has `trailingSlash: true`) except for file-like paths such as
 * `/llms.txt` or `/logo.png`.
 */
export function absoluteUrl(path = "/"): string {
  const base = siteConfig.url.replace(/\/+$/, "");
  let clean = path.startsWith("/") ? path : `/${path}`;
  const [pathname, hash] = clean.split("#");
  const isFile = /\.[a-z0-9]+$/i.test(pathname);
  clean = pathname.endsWith("/") || isFile ? pathname : `${pathname}/`;
  return `${base}${clean}${hash ? `#${hash}` : ""}`;
}

/** Build-time ISO date (YYYY-MM-DD) used as a sensible `dateModified`. */
export const BUILD_DATE = new Date().toISOString().slice(0, 10);

type PageMetadataInput = {
  /** Page title without the brand suffix (the layout template appends it). */
  title: string;
  description: string;
  /** Route path, e.g. "/services" */
  path: string;
  /** Extra keywords specific to this page. */
  keywords?: string[];
  /** Set to true to keep the page out of search engines (legal pages etc.). */
  noIndex?: boolean;
};

/**
 * Per-page metadata with a correct canonical URL and matching Open Graph /
 * Twitter cards. Without this, every page would inherit the root layout's
 * canonical ("/") and OG data, which tells search engines the whole site is
 * one page.
 */
export function pageMetadata({
  title,
  description,
  path,
  keywords,
  noIndex,
}: PageMetadataInput): Metadata {
  const fullTitle = `${title} – ${siteConfig.name}`;
  return {
    title,
    description,
    ...(keywords && { keywords: [...siteConfig.keywords, ...keywords] }),
    alternates: { canonical: path },
    openGraph: {
      title: fullTitle,
      description,
      url: path,
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
    },
    ...(noIndex && { robots: { index: false, follow: true } }),
  };
}

/** "Argenteuil, Bezons, Sannois…" — compact list for copy and meta text. */
export function serviceAreaNames(limit = siteConfig.serviceAreas.length): string[] {
  return siteConfig.serviceAreas.slice(0, limit).map((area) => area.city);
}
