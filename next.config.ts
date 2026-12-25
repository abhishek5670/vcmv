import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // AVIF first (smallest), WebP for browsers without it; keep resized copies for a month
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },
  async redirects() {
    return [
      // Links shared before each page had its own preview image
      { source: "/opengraph-image", destination: "/og/home.jpg", permanent: true },
      {
        source: "/services/stock-audit",
        destination: "/services/inventory-audit",
        permanent: true,
      },
      {
        source: "/services/foreign-company-incorporation",
        destination: "/services/india-entry",
        permanent: true,
      },
      {
        source: "/services/capital-markets",
        destination: "/services/ipo-advisory",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
