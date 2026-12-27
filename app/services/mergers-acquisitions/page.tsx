import type { Metadata } from "next";
import { buildMetadata, pageJsonLd } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import VCMVNavbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageMain from "@/components/PageMain";
import MAClient from "./MAClient";


const seo = {
  path: "/services/mergers-acquisitions",
  title: "Mergers & Acquisitions Advisory in Chennai | V C M V",
  description:
    "Target search, deal structuring, valuation, due diligence and transaction support for mergers and acquisitions. V C M V & Associates LLP, Chennai.",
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

const structuredData = pageJsonLd(seo);

export default function MAPage() {
  return (
    <PageMain>
      <JsonLd data={structuredData} />
      <VCMVNavbar />
      <MAClient />
      <Footer />
    </PageMain>
  );
}
