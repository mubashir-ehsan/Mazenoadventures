import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const MEASUREMENT_ID = import.meta.env.VITE_GA_MEASUREMENT_ID;

/**
 * Google Analytics 4 (plus SPA route tracking). Inactive until
 * VITE_GA_MEASUREMENT_ID is set at build/deploy time.
 */
const Analytics = () => {
  const location = useLocation();

  useEffect(() => {
    if (!MEASUREMENT_ID || document.getElementById("ga-gtag")) return;

    const script = document.createElement("script");
    script.id = "ga-gtag";
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${MEASUREMENT_ID}`;
    document.head.appendChild(script);

    window.dataLayer = window.dataLayer || [];
    window.gtag = (...args: unknown[]) => {
      window.dataLayer!.push(args);
    };
    window.gtag("js", new Date());
    window.gtag("config", MEASUREMENT_ID, { send_page_view: false });
  }, []);

  useEffect(() => {
    if (!MEASUREMENT_ID || !window.gtag) return;
    window.gtag("config", MEASUREMENT_ID, {
      page_path: `${location.pathname}${location.search}`,
    });
  }, [location.pathname, location.search]);

  return null;
};

export default Analytics;
