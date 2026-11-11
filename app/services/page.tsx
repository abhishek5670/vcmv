import type { Metadata } from "next";
import { buildMetadata, breadcrumbSchema, jsonLd } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import VCMVNavbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ServicesPageClient from "./ServicesPageClient";

const seo = {
  path: "/services",
  title: "CA Services in Chennai: Tax, Audit & Advisory | VCMV",
  description:
    "Direct and international tax, transfer pricing, GST, audit, litigation, valuation, M&A and India entry services from Chartered Accountants in Chennai.",
  keywords: [
    "CA Services Chennai",
    "Tax Advisory",
    "GST Services",
    "Assurance Services",
    "Business Advisory",
    "V C M V",
  ],
};

export const metadata: Metadata = buildMetadata(seo);

const structuredData = jsonLd(breadcrumbSchema([{ name: "Services", path: seo.path }]));

export default function ServicesPage() {
  return (
    <main id="main-content">
      <JsonLd data={structuredData} />
      <VCMVNavbar />
      <ServicesPageClient />
      <Footer />
    </main>
  );
}
