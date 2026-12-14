import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // GitHub Pages serves plain files: export static HTML to out/ (one folder per page).
  output: "export",
  trailingSlash: true,
  // No image server on GitHub Pages; images in public/ are pre-sized instead.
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
