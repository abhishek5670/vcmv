import type { Metadata } from "next";
import { buildMetadata, breadcrumbSchema, jsonLd, serviceSchema } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import VCMVNavbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import GSTClient from "./GSTClient";

const seo = {
  path: "/services/gst-indirect-tax",
  title: "GST Consultants & Indirect Tax Advisory in Chennai | VCMV",
  description:
    "GST advisory, monthly compliance, refunds, SVB registration and indirect tax litigation for businesses across India. VCMV & Associates LLP, Chennai.",
  keywords: [
    "GST Advisory Chennai",
    "GST Compliance",
    "Indirect Tax India",
    "GST Refund",
    "SVB Registration",
    "Foreign Trade Policy Advisory",
  ],
};

export const metadata: Metadata = buildMetadata(seo);

const structuredData = jsonLd(
  serviceSchema({ name: "GST & Indirect Tax Advisory Services", description: seo.description, path: seo.path }),
  breadcrumbSchema([
    { name: "Services", path: "/services" },
    { name: "GST & Indirect Tax Advisory Services", path: seo.path },
  ])
);

export default function GSTPage() {
  return (
    <main id="main-content">
      <JsonLd data={structuredData} />
      <VCMVNavbar />
      <GSTClient />
      <Footer />
    </main>
  );
}
