import Script from "next/script";
import { getAnalyticsConfig } from "@/lib/analytics";

/** Visit counter (Umami). Renders nothing until UMAMI_WEBSITE_ID is set. */
export function Analytics() {
  const config = getAnalyticsConfig();
  if (!config) return null;
  return <Script src={config.src} data-website-id={config.websiteId} strategy="afterInteractive" />;
}
