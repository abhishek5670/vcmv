import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "V C M V & Associates LLP",
    short_name: "V C M V",
    description:
      "Chartered Accountants, Tax, Assurance & Business Advisory in Chennai, India.",
    start_url: "/",
    display: "standalone",
    background_color: "#F7F9F9",
    theme_color: "#1A1E25",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
