import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export so the site can be hosted on GitHub Pages, Netlify,
  // or any plain static host.
  output: "export",
  images: {
    unoptimized: true,
  },
  trailingSlash: true,
  // cacheComponents implies Partial Prerendering, which cannot run in
  // export mode. The whole site is static, so neither is needed.
  cacheComponents: false,
  partialPrefetching: false,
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
