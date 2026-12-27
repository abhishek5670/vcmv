import type { Metadata } from "next";
import { buildMetadata, pageJsonLd } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import VCMVNavbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageMain from "@/components/PageMain";
import InventoryAuditClient from "./InventoryAuditClient";

const seo = {
  path: "/services/inventory-audit",
  title: "Stock Audit & Inventory Verification in Chennai | V C M V",
  description:
    "Independent stock audits for banks and consortiums: physical verification, warehouse checks, reconciliation and shrinkage analysis. V C M V, Chennai.",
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

const structuredData = pageJsonLd(seo);

export default function InventoryAuditPage() {
  return (
    <PageMain>
      <JsonLd data={structuredData} />
      <VCMVNavbar />
      <InventoryAuditClient />
      <Footer />
    </PageMain>
  );
}
