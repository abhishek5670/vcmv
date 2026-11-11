import type { Metadata } from "next";
import { buildMetadata, breadcrumbSchema, jsonLd } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import VCMVNavbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import InsightsPageClient from "./InsightsPageClient";

const seo = {
  path: "/insights",
  title: "Tax & Regulatory Insights | VCMV Chennai",
  description:
    "Tax updates, GST insights, international tax and regulatory articles from V C M V & Associates LLP. Stay informed on developments affecting your business.",
  keywords: [
    "Tax Insights India",
    "GST Updates",
    "International Tax News",
    "Transfer Pricing Updates",
    "Budget Analysis India",
    "Tax Case Law",
  ],
};

export const metadata: Metadata = buildMetadata(seo);

const structuredData = jsonLd(breadcrumbSchema([{ name: "Insights", path: seo.path }]));

export default function InsightsPage() {
  return (
    <main id="main-content">
      <JsonLd data={structuredData} />
      <VCMVNavbar />
      <InsightsPageClient />
      <Footer />
    </main>
  );
}
