import type { NextConfig } from "next";

// Set by the GitHub Pages workflow (e.g. "/kgis-wokshop"); empty when running locally.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  // Build plain HTML/CSS/JS into ./out so it can be hosted on GitHub Pages.
  // (Cache Components and Partial Prefetching are not supported with static export.)
  output: "export",
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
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
