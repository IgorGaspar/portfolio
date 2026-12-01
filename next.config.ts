import type { NextConfig } from "next";
import { FOLDER_DESTINATION, FOLDER_PATH } from "./lib/folder-link";

// Staging (develop branch) is a public URL too: keep every response out of search engines.
const isStaging = process.env.SITE_ENV === "staging";

const nextConfig: NextConfig = {
  // Self-hosted on a VPS with Coolify (see Dockerfile).
  output: "standalone",
  // The agent prompt files are read from disk at runtime, so they must ship with the server.
  outputFileTracingIncludes: {
    "/api/agent": ["./content/agent/*.md"],
  },
  // The stylesheet is small (Tailwind): inlining removes a render-blocking round trip on first visit.
  experimental: { inlineCss: true },
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async headers() {
    if (!isStaging) return [];
    return [{ source: "/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] }];
  },
  // Portuguese is served unprefixed ("/"), English under "/en".
  async redirects() {
    return [
      // QR code of the printed flyer. Temporary, so the destination can change after printing.
      { source: FOLDER_PATH, destination: FOLDER_DESTINATION, permanent: false },
      { source: "/pt", destination: "/", permanent: true },
      // The generated OG image is advertised under /pt/ (its route segment): serve it there
      // directly, because link-preview crawlers do not always follow a redirect.
      { source: "/pt/:path((?!opengraph-image).+)", destination: "/:path", permanent: true },
    ];
  },
  async rewrites() {
    return [
      { source: "/", destination: "/pt" },
      {
        source: "/:path((?!pt/|pt$|en/|en$|api/|_next/|media/).*)",
        destination: "/pt/:path",
      },
    ];
  },
};

export default nextConfig;
