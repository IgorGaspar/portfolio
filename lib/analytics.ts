import { isStaging } from "@/lib/i18n";

/** Umami Cloud's tracker. Cookieless and without personal data, so no consent banner. */
export const UMAMI_DEFAULT_SRC = "https://cloud.umami.is/script.js";

export type AnalyticsConfig = { src: string; websiteId: string };

/**
 * The analytics script to load, or null when it is off: no website id configured, or the
 * staging deploy (its visits would pollute the production numbers).
 */
export function getAnalyticsConfig(
  env: Record<string, string | undefined> = process.env,
  staging: boolean = isStaging,
): AnalyticsConfig | null {
  const websiteId = env.UMAMI_WEBSITE_ID?.trim();
  if (!websiteId || staging) return null;
  return { src: env.UMAMI_SCRIPT_URL?.trim() || UMAMI_DEFAULT_SRC, websiteId };
}
