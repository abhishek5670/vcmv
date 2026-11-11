import type { Metadata } from "next";
import { buildMetadata, breadcrumbSchema, jsonLd, serviceSchema } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import VCMVNavbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import TransferPricingClient from "./TransferPricingClient";

const seo = {
  path: "/services/transfer-pricing",
  title: "Transfer Pricing Services in Chennai | VCMV",
  description:
    "Transfer pricing documentation, benchmarking, Form 3CEB, APA and MAP filings, and TPO representation for multinational groups. VCMV, Chennai.",
  keywords: [
    "Transfer Pricing Services India",
    "Form 3CEB",
    "APA India",
    "Transfer Pricing Documentation",
    "Country-by-Country Reporting",
    "TPO Representation",
  ],
};

export const metadata: Metadata = buildMetadata(seo);

const structuredData = jsonLd(
  serviceSchema({ name: "Transfer Pricing Advisory & Compliance Services", description: seo.description, path: seo.path }),
  breadcrumbSchema([
    { name: "Services", path: "/services" },
    { name: "Transfer Pricing Advisory & Compliance Services", path: seo.path },
  ])
);

export default function TransferPricingPage() {
  return (
    <main id="main-content">
      <JsonLd data={structuredData} />
      <VCMVNavbar />
      <TransferPricingClient />
      <Footer />
    </main>
  );
}
