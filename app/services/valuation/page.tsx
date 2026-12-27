import type { Metadata } from "next";
import { buildMetadata, pageJsonLd } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import VCMVNavbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageMain from "@/components/PageMain";
import ValuationClient from "./ValuationClient";

const seo = {
  path: "/services/valuation",
  title: "Business Valuation Services in Chennai | V C M V",
  description:
    "Independent business and share valuations under FEMA, the Companies Act and income tax rules, for deals, reporting and decisions. V C M V, Chennai.",
  keywords: [
    "Business Valuation Services India",
    "Equity Valuation",
    "FEMA Valuation",
    "ESOP Valuation",
    "M&A Valuation",
    "Startup Valuation India",
  ],
};

export const metadata: Metadata = buildMetadata(seo);

const structuredData = pageJsonLd(seo);

export default function ValuationPage() {
  return (
    <PageMain>
      <JsonLd data={structuredData} />
      <VCMVNavbar />
      <ValuationClient />
      <Footer />
    </PageMain>
  );
}
