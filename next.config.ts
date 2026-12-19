import type { NextConfig } from "next";

/**
 * Static export for GitHub Pages (19 Dec 2026): `npm run build` writes the whole site to `out/`.
 * GitHub Pages has no image server, so images are served as they are (they are already resized).
 * trailingSlash makes every page a folder with index.html, which GitHub Pages serves reliably.
 */
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
