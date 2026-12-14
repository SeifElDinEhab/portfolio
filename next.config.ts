import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    qualities: [85],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**.ctfassets.net", // Contentful CDN domain
      },
    ],
  },
};

export default nextConfig;
