import type { Metadata } from "next";
import { buildMetadata, pageJsonLd } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import VCMVNavbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageMain from "@/components/PageMain";
import IPOAdvisoryClient from "./IPOAdvisoryClient";

const seo = {
  path: "/services/ipo-advisory",
  title: "IPO Advisory for SME & Mainboard Listings | V C M V",
  description:
    "IPO readiness, SME and Mainboard listing advice, SEBI ICDR restatement, DRHP support and capital structuring from V C M V & Associates LLP, Chennai.",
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

const structuredData = pageJsonLd(seo);

export default function IPOAdvisoryPage() {
  return (
    <PageMain>
      <JsonLd data={structuredData} />
      <VCMVNavbar />
      <IPOAdvisoryClient />
      <Footer />
    </PageMain>
  );
}
