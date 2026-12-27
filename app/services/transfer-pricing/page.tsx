import type { Metadata } from "next";
import { buildMetadata, pageJsonLd } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import VCMVNavbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageMain from "@/components/PageMain";
import TransferPricingClient from "./TransferPricingClient";

const seo = {
  path: "/services/transfer-pricing",
  title: "Transfer Pricing Services in Chennai | V C M V",
  description:
    "Transfer pricing documentation, benchmarking, Form 3CEB, APA and MAP filings, and TPO representation for multinational groups. V C M V, Chennai.",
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

const structuredData = pageJsonLd(seo);

export default function TransferPricingPage() {
  return (
    <PageMain>
      <JsonLd data={structuredData} />
      <VCMVNavbar />
      <TransferPricingClient />
      <Footer />
    </PageMain>
  );
}
