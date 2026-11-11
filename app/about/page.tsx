import type { Metadata } from "next";
import { buildMetadata, breadcrumbSchema, jsonLd } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import VCMVNavbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AboutPageClient from "./AboutPageClient";

const seo = {
  path: "/about",
  title: "About VCMV & Associates LLP | CA Firm in Chennai",
  description:
    "VCMV & Associates LLP is a Chennai firm of Chartered Accountants founded by Big4 alumni, advising on tax, assurance, litigation and business strategy.",
  keywords: [
    "About V C M V",
    "Chartered Accountants Chennai",
    "CA Firm Chennai",
    "Big4 Alumni",
    "Tax Advisory Firm",
  ],
};

export const metadata: Metadata = buildMetadata(seo);

const structuredData = jsonLd(breadcrumbSchema([{ name: "About", path: seo.path }]));

export default function AboutPage() {
  return (
    <main id="main-content">
      <JsonLd data={structuredData} />
      <VCMVNavbar />
      <AboutPageClient />
      <Footer />
    </main>
  );
}
