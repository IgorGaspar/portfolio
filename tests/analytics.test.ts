import { describe, expect, it } from "vitest";
import nextConfig from "@/next.config";
import { getAnalyticsConfig, UMAMI_DEFAULT_SRC } from "@/lib/analytics";
import { FOLDER_DESTINATION, FOLDER_PATH } from "@/lib/folder-link";

describe("getAnalyticsConfig", () => {
  it("is off without a website id", () => {
    expect(getAnalyticsConfig({}, false)).toBeNull();
    expect(getAnalyticsConfig({ UMAMI_WEBSITE_ID: "  " }, false)).toBeNull();
  });

  it("is off on staging even with a website id", () => {
    expect(getAnalyticsConfig({ UMAMI_WEBSITE_ID: "abc" }, true)).toBeNull();
  });

  it("uses Umami Cloud by default and accepts a self-hosted script", () => {
    expect(getAnalyticsConfig({ UMAMI_WEBSITE_ID: "abc" }, false)).toEqual({
      src: UMAMI_DEFAULT_SRC,
      websiteId: "abc",
    });
    expect(
      getAnalyticsConfig(
        { UMAMI_WEBSITE_ID: "abc", UMAMI_SCRIPT_URL: "https://stats.example.com/script.js" },
        false,
      ),
    ).toEqual({ src: "https://stats.example.com/script.js", websiteId: "abc" });
  });
});

describe("flyer short link", () => {
  it("redirects /folder to the showcase with UTM tags, temporarily", async () => {
    const redirects = await nextConfig.redirects!();
    expect(redirects).toContainEqual({
      source: FOLDER_PATH,
      destination: FOLDER_DESTINATION,
      permanent: false,
    });
    const params = new URL(FOLDER_DESTINATION, "https://igorgaspar.tech").searchParams;
    expect(params.get("utm_source")).toBe("folder");
    expect(params.get("utm_medium")).toBe("impresso");
  });
});
