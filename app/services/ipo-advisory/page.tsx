import type { Metadata } from "next";
import { buildMetadata, breadcrumbSchema, jsonLd, serviceSchema } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import VCMVNavbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import IPOAdvisoryClient from "./IPOAdvisoryClient";

const seo = {
  path: "/services/ipo-advisory",
  title: "IPO Advisory for SME & Mainboard Listings | VCMV",
  description:
    "IPO readiness, SME and Mainboard listing advice, SEBI ICDR restatement, DRHP support and capital structuring from VCMV & Associates LLP, Chennai.",
  keywords: [
    "IPO Advisory Chennai",
    "SME IPO Consultant",
    "SEBI ICDR Restated Accounts",
    "DRHP Preparation",
    "BSE SME NSE Emerge Advisory",
    "Capital Market Services CA",
    "Pre-IPO Due Diligence",
    "V C M V",
  ],
};

export const metadata: Metadata = buildMetadata(seo);

const structuredData = jsonLd(
  serviceSchema({ name: "IPO Advisory & Capital Market Services", description: seo.description, path: seo.path }),
  breadcrumbSchema([
    { name: "Services", path: "/services" },
    { name: "IPO Advisory & Capital Market Services", path: seo.path },
  ])
);

export default function IPOAdvisoryPage() {
  return (
    <main id="main-content">
      <JsonLd data={structuredData} />
      <VCMVNavbar />
      <IPOAdvisoryClient />
      <Footer />
    </main>
  );
}
