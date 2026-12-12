import path from "node:path";
import type { NextConfig } from "next";

// Static export for GitHub Pages: set GITHUB_PAGES=true (and BASE_PATH=/<repo> for project sites).
// The API route is removed before a static build, because static hosting cannot run server code.
const isPages = process.env.GITHUB_PAGES === "true";
const basePath = isPages ? process.env.BASE_PATH ?? "" : "";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  ...(isPages
    ? {
        output: "export",
        basePath,
        trailingSlash: true,
        images: { unoptimized: true },
      }
    : { images: { formats: ["image/avif", "image/webp"] } }),
  experimental: { optimizePackageImports: ["lucide-react", "framer-motion"] },
  sassOptions: {
    // Lets Bootstrap's internal relative @imports resolve under Turbopack on Windows.
    loadPaths: [path.join(process.cwd(), "node_modules/bootstrap/scss")],
    // Bootstrap 5.3 still uses @import internally; silence its deprecation noise.
    silenceDeprecations: ["import", "global-builtin", "color-functions", "if-function"],
    quietDeps: true,
  },
};

export default nextConfig;
