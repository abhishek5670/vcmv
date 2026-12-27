import type { Metadata } from "next";
import { buildMetadata, pageJsonLd } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import VCMVNavbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageMain from "@/components/PageMain";
import InsightsPageClient from "./InsightsPageClient";

const seo = {
  path: "/insights",
  title: "Tax & Regulatory Insights | V C M V Chennai",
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

const structuredData = pageJsonLd(seo);

export default function InsightsPage() {
  return (
    <PageMain>
      <JsonLd data={structuredData} />
      <VCMVNavbar />
      <InsightsPageClient />
      <Footer />
    </PageMain>
  );
}
