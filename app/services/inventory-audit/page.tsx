import type { Metadata } from "next";
import { buildMetadata, breadcrumbSchema, jsonLd, serviceSchema } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import VCMVNavbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import InventoryAuditClient from "./InventoryAuditClient";

const seo = {
  path: "/services/inventory-audit",
  title: "Stock Audit & Inventory Verification in Chennai | VCMV",
  description:
    "Independent stock audits for banks and consortiums: physical verification, warehouse checks, reconciliation and shrinkage analysis. VCMV, Chennai.",
  keywords: [
    "Stock Audit Chennai",
    "Inventory Verification Services",
    "Bank Stock Audit CA",
    "Consortium Lender Stock Audit",
    "Warehouse Physical Verification",
    "Book vs Physical Reconciliation",
    "Inventory Valuation",
    "Shrinkage Analysis",
    "V C M V",
  ],
};

export const metadata: Metadata = buildMetadata(seo);

const structuredData = jsonLd(
  serviceSchema({ name: "Stock Audit & Inventory Verification Services", description: seo.description, path: seo.path }),
  breadcrumbSchema([
    { name: "Services", path: "/services" },
    { name: "Stock Audit & Inventory Verification Services", path: seo.path },
  ])
);

export default function InventoryAuditPage() {
  return (
    <main id="main-content">
      <JsonLd data={structuredData} />
      <VCMVNavbar />
      <InventoryAuditClient />
      <Footer />
    </main>
  );
}
