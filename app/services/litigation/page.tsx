import type { Metadata } from "next";
import { buildMetadata, pageJsonLd } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import VCMVNavbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageMain from "@/components/PageMain";
import LitigationClient from "./LitigationClient";

const seo = {
  path: "/services/litigation",
  title: "Tax Litigation & Appeals in Chennai | V C M V",
  description:
    "Representation in income tax, GST, customs and excise disputes, from assessment through the appellate forums. V C M V & Associates LLP, Chennai.",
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

const structuredData = pageJsonLd(seo);

export default function LitigationPage() {
  return (
    <PageMain>
      <JsonLd data={structuredData} />
      <VCMVNavbar />
      <LitigationClient />
      <Footer />
    </PageMain>
  );
}
