import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
  },
  poweredByHeader: false,
  async redirects() {
    return [
      // Legacy WordPress utility pages with no redesign equivalent.
      { source: "/test", destination: "/", permanent: true },
      { source: "/test/", destination: "/", permanent: true },
    ];
  },
};

export default nextConfig;
