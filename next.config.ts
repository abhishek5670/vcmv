import type { NextConfig } from "next";
import sizes from "./image-sizes.json";

const nextConfig: NextConfig = {
  images: {
    // AVIF first (smallest), WebP for browsers without it; keep resized copies for a month
    formats: ["image/avif", "image/webp"],
    // 75 is the default for small pictures; photos ask for 90 (components/ui/photo.tsx)
    qualities: [75, 90],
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

/** Plain files for Firebase Hosting (npm run deploy:firebase). Its redirects are in firebase.json: keep both lists the same. */
const firebaseConfig: NextConfig = {
  output: "export",
  images: {
    loader: "custom",
    loaderFile: "./lib/image-loader.ts",
    deviceSizes: sizes.device,
    imageSizes: sizes.image,
    qualities: [75, 90],
  },
};

export default process.env.FIREBASE_BUILD ? firebaseConfig : nextConfig;
