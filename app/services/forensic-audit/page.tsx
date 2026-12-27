import type { Metadata } from "next";
import { buildMetadata, pageJsonLd } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import VCMVNavbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageMain from "@/components/PageMain";
import ForensicAuditClient from "./ForensicAuditClient";

const seo = {
  path: "/services/forensic-audit",
  title: "Forensic Audit & Fraud Investigation in Chennai | V C M V",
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

const structuredData = pageJsonLd(seo);

export default function ForensicAuditPage() {
  return (
    <PageMain>
      <JsonLd data={structuredData} />
      <VCMVNavbar />
      <ForensicAuditClient />
      <Footer />
    </PageMain>
  );
}
