import { useEffect } from "react";
import { SEO_CONFIG, absoluteUrl } from "@/lib/seo";

type Hreflang = { href: string; hreflang: string };

export type UseSEOOptions = {
  title?: string;
  description?: string;
  keywords?: string[];
  /** Path or absolute URL. Defaults to the current route on the live domain. */
  canonical?: string;
  image?: string;
  imageAlt?: string;
  type?: string;
  robots?: string;
  siteName?: string;
  locale?: string;
  jsonLd?: Record<string, unknown> | Record<string, unknown>[];
  hreflang?: Hreflang[];
};

const managedKey = "data-seo-key";

/** Upsert a <meta> tag that this hook owns, so pages never fight over duplicate tags. */
function setMeta(attrs: Record<string, string>, content: string) {
  const key = Object.values(attrs).join("|");
  let tag = document.querySelector<HTMLMetaElement>(`meta[${managedKey}="${key}"]`);
  if (!tag) {
    // Adopt the tag from index.html if it already exists, so there is never a
    // stale duplicate that crawlers could read instead of the page-specific one.
    const natural = Object.entries(attrs).map(([k, v]) => `[${k}="${v}"]`).join("");
    tag = document.querySelector<HTMLMetaElement>(`meta${natural}`) || null;
    if (tag) {
      tag.setAttribute(managedKey, key);
    } else {
      tag = document.createElement("meta");
      tag.setAttribute(managedKey, key);
      document.head.appendChild(tag);
    }
  }
  Object.entries(attrs).forEach(([name, value]) => tag!.setAttribute(name, value));
  tag.setAttribute("content", content);
}

/** Upsert a <link> tag that this hook owns. */
function setLink(attrs: Record<string, string>, href: string) {
  const key = Object.values(attrs).join("|");
  let link = document.querySelector<HTMLLinkElement>(`link[${managedKey}="${key}"]`);
  if (!link) {
    const natural = Object.entries(attrs).map(([k, v]) => `[${k}="${v}"]`).join("");
    link = document.querySelector<HTMLLinkElement>(`link${natural}`) || null;
    if (link) {
      link.setAttribute(managedKey, key);
    } else {
      link = document.createElement("link");
      link.setAttribute(managedKey, key);
      document.head.appendChild(link);
    }
  }
  Object.entries(attrs).forEach(([name, value]) => link!.setAttribute(name, value));
  link.setAttribute("href", href);
}

/**
 * Dependency-free SEO helper. Applies page-level metadata to <head> on every
 * route change. Site-wide schema is embedded statically in index.html so it is
 * also visible to crawlers that do not execute JavaScript.
 */
export function useSEO({
  title,
  description,
  keywords,
  canonical,
  image,
  imageAlt,
  type = "website",
  robots,
  siteName,
  locale,
  jsonLd,
  hreflang,
}: UseSEOOptions = {}) {
  // Stable JSON keys keep the effect from re-running on every render when pages
  // pass fresh object/array literals, while still reacting to content changes.
  const keywordsKey = JSON.stringify(keywords ?? null);
  const jsonLdKey = JSON.stringify(jsonLd ?? null);
  const hreflangKey = JSON.stringify(hreflang ?? null);

  useEffect(() => {
    const pageKeywords = keywordsKey ? (JSON.parse(keywordsKey) as string[] | null) : null;
    const pageJsonLd = jsonLdKey
      ? (JSON.parse(jsonLdKey) as Record<string, unknown> | Record<string, unknown>[] | null)
      : null;
    const pageHreflang = hreflangKey ? (JSON.parse(hreflangKey) as Hreflang[] | null) : null;

    const resolvedTitle = title || SEO_CONFIG.defaultTitle;
    const resolvedDescription = description || SEO_CONFIG.defaultDescription;
    const resolvedCanonical = absoluteUrl(
      canonical || (typeof window !== "undefined" ? window.location.pathname : "/")
    );
    const resolvedImage = absoluteUrl(image || SEO_CONFIG.defaultImage);
    const resolvedImageAlt = imageAlt || SEO_CONFIG.defaultImageAlt;
    const resolvedSiteName = siteName || SEO_CONFIG.siteName;
    const resolvedRobots = robots || SEO_CONFIG.robots;
    const resolvedLocale = locale || SEO_CONFIG.ogLocale;

    document.title = resolvedTitle;

    setMeta({ name: "description" }, resolvedDescription);
    setMeta({ name: "robots" }, resolvedRobots);
    setMeta({ name: "googlebot" }, resolvedRobots);

    if (pageKeywords && pageKeywords.length) {
      const unique = Array.from(new Set(pageKeywords.map((k) => k.trim()).filter(Boolean)));
      setMeta({ name: "keywords" }, unique.join(", "));
    }

    setLink({ rel: "canonical" }, resolvedCanonical);

    // Open Graph
    setMeta({ property: "og:type" }, type);
    setMeta({ property: "og:site_name" }, resolvedSiteName);
    setMeta({ property: "og:locale" }, resolvedLocale);
    setMeta({ property: "og:url" }, resolvedCanonical);
    setMeta({ property: "og:title" }, resolvedTitle);
    setMeta({ property: "og:description" }, resolvedDescription);
    setMeta({ property: "og:image" }, resolvedImage);
    setMeta({ property: "og:image:secure_url" }, resolvedImage);
    setMeta({ property: "og:image:type" }, "image/jpeg");
    setMeta({ property: "og:image:alt" }, resolvedImageAlt);

    // Twitter / X
    setMeta({ name: "twitter:card" }, "summary_large_image");
    setMeta({ name: "twitter:url" }, resolvedCanonical);
    setMeta({ name: "twitter:title" }, resolvedTitle);
    setMeta({ name: "twitter:description" }, resolvedDescription);
    setMeta({ name: "twitter:image" }, resolvedImage);
    setMeta({ name: "twitter:image:alt" }, resolvedImageAlt);

    // Replace only the structured data owned by this hook.
    document.querySelectorAll('script[data-seo-jsonld="true"]').forEach((el) => el.remove());
    if (pageJsonLd) {
      const schemas = Array.isArray(pageJsonLd) ? pageJsonLd : [pageJsonLd];
      schemas.forEach((schema) => {
        const script = document.createElement("script");
        script.type = "application/ld+json";
        script.setAttribute("data-seo-jsonld", "true");
        script.text = JSON.stringify(schema);
        document.head.appendChild(script);
      });
    }

    // Replace hreflang alternates owned by this hook.
    document.querySelectorAll('link[data-seo-hreflang="true"]').forEach((el) => el.remove());
    pageHreflang?.forEach(({ href, hreflang: lang }) => {
      const link = document.createElement("link");
      link.rel = "alternate";
      link.hreflang = lang;
      link.setAttribute("data-seo-hreflang", "true");
      link.href = absoluteUrl(href);
      document.head.appendChild(link);
    });
  }, [
    title,
    description,
    canonical,
    image,
    imageAlt,
    type,
    robots,
    siteName,
    locale,
    keywordsKey,
    jsonLdKey,
    hreflangKey,
  ]);
}

export default useSEO;
