import type { Metadata } from "next";
import { buildMetadata, breadcrumbSchema, jsonLd, serviceSchema } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import VCMVNavbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MAClient from "./MAClient";


const seo = {
  path: "/services/mergers-acquisitions",
  title: "Mergers & Acquisitions Advisory in Chennai | VCMV",
  description:
    "Target search, deal structuring, valuation, due diligence and transaction support for mergers and acquisitions. VCMV & Associates LLP, Chennai.",
  keywords: [
    "M&A Advisory India",
    "Mergers Acquisitions Chennai",
    "Due Diligence India",
    "Deal Advisory",
    "Transaction Advisory",
    "Business Acquisition India",
  ],
};

export const metadata: Metadata = buildMetadata(seo);

const structuredData = jsonLd(
  serviceSchema({ name: "Mergers & Acquisitions Advisory", description: seo.description, path: seo.path }),
  breadcrumbSchema([
    { name: "Services", path: "/services" },
    { name: "Mergers & Acquisitions Advisory", path: seo.path },
  ])
);

export default function MAPage() {
  return (
    <main id="main-content">
      <JsonLd data={structuredData} />
      <VCMVNavbar />
      <MAClient />
      <Footer />
    </main>
  );
}
