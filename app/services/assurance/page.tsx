import type { Metadata } from "next";
import { buildMetadata, breadcrumbSchema, jsonLd, serviceSchema } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import VCMVNavbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AssuranceClient from "./AssuranceClient";

const seo = {
  path: "/services/assurance",
  title: "Statutory Audit & Assurance Services in Chennai | VCMV",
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

const structuredData = jsonLd(
  serviceSchema({ name: "Audit & Assurance Services", description: seo.description, path: seo.path }),
  breadcrumbSchema([
    { name: "Services", path: "/services" },
    { name: "Audit & Assurance Services", path: seo.path },
  ])
);

export default function AssurancePage() {
  return (
    <main id="main-content">
      <JsonLd data={structuredData} />
      <VCMVNavbar />
      <AssuranceClient />
      <Footer />
    </main>
  );
}
