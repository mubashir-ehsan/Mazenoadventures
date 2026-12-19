/**
 * Central SEO configuration.
 *
 * All canonical URLs, social preview URLs and structured-data URLs are built
 * from `baseUrl`, so they stay consistent with the live production domain
 * regardless of where the app is being developed or previewed.
 */
export const SEO_CONFIG = {
  siteName: "Mazano Adventures",
  /** Primary live domain (no trailing slash). */
  baseUrl: "https://www.mazenoadventures.com",
  defaultTitle: "Adventures & Expeditions in Pakistan | Mazano Adventures",
  defaultDescription:
    "Leading mountaineering service provider in Pakistan: guided K2 expeditions, adventure treks, winter sports and skiing in the Karakoram. Book online.",
  defaultKeywords: [
    "mountaineering service provider in pakistan",
    "expeditions in pakistan",
    "adventures in pakistan",
    "winter sport in pakistan",
    "winter sports pakistan",
    "skiing in pakistan",
    "k2 expedition pakistan",
    "mountain expeditions pakistan",
    "nanga parbat trek",
    "trekking pakistan",
    "karakoram expeditions",
    "adventure tours pakistan",
  ],
  /** Real social preview image (1200x630+ recommended). */
  defaultImage: "/og-image.jpg",
  defaultImageAlt: "Mazano Adventures – mountain expeditions and treks in Pakistan",
  ogLocale: "en_US",
  robots: "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1",
} as const;

export type SEOConfig = typeof SEO_CONFIG;

/** Resolve a root-relative path (or an already-absolute URL) against the live domain. */
export function absoluteUrl(path: string): string {
  if (!path) return SEO_CONFIG.baseUrl;
  if (/^https?:\/\//i.test(path)) return path;
  const base = SEO_CONFIG.baseUrl.replace(/\/$/, "");
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}

/** Build a canonical URL for a route path, e.g. `/trek/k2-base-camp-trek`. */
export function canonicalUrl(path: string): string {
  return absoluteUrl(path);
}

/** "K2 BASE CAMP TREK" -> "K2 Base Camp Trek" for human-readable titles. */
export function titleCase(value: string): string {
  return value
    .toLowerCase()
    .replace(/(^|[\s–—-])([a-z])/g, (_match, sep: string, char: string) => `${sep}${char.toUpperCase()}`)
    .trim();
}

/** Strip HTML/markdown-ish characters out of descriptions used in meta tags. */
export function cleanDescription(value: string, maxLength = 160): string {
  const clean = value.replace(/\s+/g, " ").replace(/[*_#`>]/g, "").trim();
  return clean.length > maxLength ? `${clean.slice(0, maxLength - 1).trimEnd()}…` : clean;
}
