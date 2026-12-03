import path from "node:path";
import type { NextConfig } from "next";

// Fully static site: `next build` writes plain HTML/CSS/JS to `out/`,
// which any free static host can serve. Cache Components and Partial
// Prefetching are not supported with static export, so they stay off.
const nextConfig: NextConfig = {
  output: "export",
  // Set only while the site is served from a sub-folder (GitHub Pages address
  // without the custom domain). Empty when served from tnschoolguide.com.
  basePath: process.env.BASE_PATH || undefined,
  trailingSlash: true,
  images: { unoptimized: true },
  // A lockfile in the parent folder confuses root detection; pin it here.
  turbopack: { root: path.resolve(__dirname) },
};

export default nextConfig;
