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
  async headers() {
    return [
      {
        source: "/:path*.mp4",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
