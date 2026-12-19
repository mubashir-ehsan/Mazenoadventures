import { useSEO } from "@/hooks/use-seo";

/**
 * Safety net: applies site-wide default metadata before page-level `useSEO`
 * calls override it. The site-wide structured data is embedded statically in
 * index.html so crawlers can read it without executing JavaScript.
 */
const DefaultSEO = () => {
  useSEO({});
  return null;
};

export default DefaultSEO;
