import type { Metadata } from "next";
import { buildMetadata, breadcrumbSchema, jsonLd, serviceSchema } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import VCMVNavbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ForensicAuditClient from "./ForensicAuditClient";

const seo = {
  path: "/services/forensic-audit",
  title: "Forensic Audit & Fraud Investigation in Chennai | VCMV",
  description:
    "Forensic audit, fraud investigation, fund-flow tracing, IBC Section 43/45/50/66 transaction audits and NPA reviews by Chartered Accountants in Chennai.",
  keywords: [
    "Forensic Audit Chennai",
    "Fraud Investigation CA",
    "Fund Flow Tracing",
    "Bank Forensic Audit",
    "IBC Transaction Audit Section 66",
    "NPA Investigation",
    "Expert Witness Financial Dispute",
    "V C M V",
  ],
};

export const metadata: Metadata = buildMetadata(seo);

const structuredData = jsonLd(
  serviceSchema({ name: "Forensic Audit & Investigation Services", description: seo.description, path: seo.path }),
  breadcrumbSchema([
    { name: "Services", path: "/services" },
    { name: "Forensic Audit & Investigation Services", path: seo.path },
  ])
);

export default function ForensicAuditPage() {
  return (
    <main id="main-content">
      <JsonLd data={structuredData} />
      <VCMVNavbar />
      <ForensicAuditClient />
      <Footer />
    </main>
  );
}
