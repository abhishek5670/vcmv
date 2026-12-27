import type { Metadata } from "next";
import { buildMetadata, pageJsonLd } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import VCMVNavbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageMain from "@/components/PageMain";
import AssuranceClient from "./AssuranceClient";

const seo = {
  path: "/services/assurance",
  title: "Statutory Audit & Assurance Services in Chennai | V C M V",
  description:
    "Statutory, tax, internal and inventory audits plus IFRS reporting from Chartered Accountants in Chennai. Assurance your lenders and board can rely on.",
  keywords: [
    "Audit Services Chennai",
    "Statutory Audit",
    "Inventory Audit",
    "Internal Audit",
    "Forensic Audit",
    "IFRS Reporting",
    "IFC Testing",
  ],
};

export const metadata: Metadata = buildMetadata(seo);

const structuredData = pageJsonLd(seo);

export default function AssurancePage() {
  return (
    <PageMain>
      <JsonLd data={structuredData} />
      <VCMVNavbar />
      <AssuranceClient />
      <Footer />
    </PageMain>
  );
}
