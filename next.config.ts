import type { NextConfig } from "next";
import firebase from "./firebase.json";
import sizes from "./image-sizes.json";

const nextConfig: NextConfig = {
  images: {
    // AVIF first (smallest), WebP for browsers without it; keep resized copies for a month
    formats: ["image/avif", "image/webp"],
    // 75 is the default for small pictures; photos ask for 90 (components/ui/photo.tsx)
    qualities: [75, 90],
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },
  // Old addresses, including those of the WordPress site that used vcmv.in before. Listed in firebase.json.
  async redirects() {
    return firebase.hosting.redirects.map(({ source, destination }) => ({ source, destination, permanent: true }));
  },
};

/** Plain files for Firebase Hosting (npm run deploy:firebase). */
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
