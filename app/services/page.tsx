import type { Metadata } from "next";
import { buildMetadata, pageJsonLd } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import VCMVNavbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageMain from "@/components/PageMain";
import ServicesPageClient from "./ServicesPageClient";

const seo = {
  path: "/services",
  title: "CA Services in Chennai: Tax, Audit & Advisory | V C M V",
  description:
    "Direct and international tax, transfer pricing, GST, audit, litigation, valuation, M&A and India entry services from Chartered Accountants in Chennai.",
  keywords: [
    "CA Services Chennai",
    "Tax Advisory",
    "GST Services",
    "Assurance Services",
    "Business Advisory",
    "V C M V",
  ],
};

export const metadata: Metadata = buildMetadata(seo);

const structuredData = pageJsonLd(seo);

export default function ServicesPage() {
  return (
    <PageMain>
      <JsonLd data={structuredData} />
      <VCMVNavbar />
      <ServicesPageClient />
      <Footer />
    </PageMain>
  );
}
