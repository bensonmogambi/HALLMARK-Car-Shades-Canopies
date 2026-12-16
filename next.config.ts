import type { NextConfig } from "next";
import { PHASE_DEVELOPMENT_SERVER } from "next/constants";

/**
 * `npm run dev` writes to .next-dev and `npm run build` writes to .next, so a running dev
 * server and a production build can never overwrite each other's files. (Sharing one folder
 * caused the random "Cannot find module for page" / "Invariant" failures.)
 */
export default function config(phase: string): NextConfig {
  return {
    distDir: process.env.NEXT_DIST_DIR || (phase === PHASE_DEVELOPMENT_SERVER ? ".next-dev" : ".next"),
    images: {
      // Real photos (JPG/PNG) dropped into /public/images are served as AVIF/WebP automatically.
      formats: ["image/avif", "image/webp"],
      deviceSizes: [360, 480, 640, 768, 1024, 1280, 1600],
      // Optimised images are cached for a year (they only change when you replace the file).
      minimumCacheTTL: 31536000,
    },
    poweredByHeader: false,
  };
}
