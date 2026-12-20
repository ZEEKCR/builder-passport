import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // No generamos AGENTS.md automáticamente: el repo tiene el suyo.
  agentRules: false,
  experimental: {
    agentUpgrade: false,
    // 2 MB de foto + campos del formulario y overhead de multipart.
    serverActions: {
      bodySizeLimit: "4mb",
    },
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  serverExternalPackages: ["@electric-sql/pglite", "pg"],
};

export default nextConfig;
