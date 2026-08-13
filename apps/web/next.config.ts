import path from "node:path";
import { fileURLToPath } from "node:url";
import type { NextConfig } from "next";

const configDir = path.dirname(fileURLToPath(import.meta.url));
const monorepoRoot = path.resolve(configDir, "../..");

const nextConfig: NextConfig = {
  transpilePackages: [
    "@blumen/ui",
    "@blumen/config",
    "@blumen/mock-platform",
    "@blumen/motion",
  ],
  serverExternalPackages: ["lightningcss", "@tailwindcss/oxide"],
  turbopack: {
    root: monorepoRoot,
  },
  outputFileTracingRoot: monorepoRoot,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
};

export default nextConfig;
