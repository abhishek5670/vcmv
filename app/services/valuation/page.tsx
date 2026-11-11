import type { Metadata } from "next";
import { buildMetadata, breadcrumbSchema, jsonLd, serviceSchema } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import VCMVNavbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ValuationClient from "./ValuationClient";

const seo = {
  path: "/services/valuation",
  title: "Business Valuation Services in Chennai | VCMV",
  description:
    "Independent business and share valuations under FEMA, the Companies Act and income tax rules, for deals, reporting and decisions. VCMV, Chennai.",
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

const structuredData = jsonLd(
  serviceSchema({ name: "Business & Equity Valuation Services", description: seo.description, path: seo.path }),
  breadcrumbSchema([
    { name: "Services", path: "/services" },
    { name: "Business & Equity Valuation Services", path: seo.path },
  ])
);

export default function ValuationPage() {
  return (
    <main id="main-content">
      <JsonLd data={structuredData} />
      <VCMVNavbar />
      <ValuationClient />
      <Footer />
    </main>
  );
}
