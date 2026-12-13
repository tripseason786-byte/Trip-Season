import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Hide the Next.js dev badge (it only ever shows in `next dev`, never on the live site).
  devIndicators: false,
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    // Serve modern formats; Next.js picks AVIF first, then WebP.
    formats: ["image/avif", "image/webp"],
    qualities: [70, 75],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
