import type { Metadata } from "next";
import { buildMetadata, breadcrumbSchema, jsonLd, serviceSchema } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import VCMVNavbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import LitigationClient from "./LitigationClient";

const seo = {
  path: "/services/litigation",
  title: "Tax Litigation & Appeals in Chennai | VCMV",
  description:
    "Representation in income tax, GST, customs and excise disputes, from assessment through the appellate forums. VCMV & Associates LLP, Chennai.",
  keywords: [
    "Tax Litigation India",
    "Income Tax Appeals",
    "GST Litigation",
    "ITAT Representation",
    "Tax Dispute Resolution",
    "DRP India",
  ],
};

export const metadata: Metadata = buildMetadata(seo);

const structuredData = jsonLd(
  serviceSchema({ name: "Tax Litigation & Dispute Resolution Services", description: seo.description, path: seo.path }),
  breadcrumbSchema([
    { name: "Services", path: "/services" },
    { name: "Tax Litigation & Dispute Resolution Services", path: seo.path },
  ])
);

export default function LitigationPage() {
  return (
    <main id="main-content">
      <JsonLd data={structuredData} />
      <VCMVNavbar />
      <LitigationClient />
      <Footer />
    </main>
  );
}
