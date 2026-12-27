import type { Metadata } from "next";
import { buildMetadata, pageJsonLd } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import VCMVNavbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageMain from "@/components/PageMain";
import GSTClient from "./GSTClient";

const seo = {
  path: "/services/gst-indirect-tax",
  title: "GST Consultants in Chennai: Refunds & Disputes | V C M V",
  description:
    "GST registration, returns, refunds, notices and appeals, plus customs and SVB advice, for businesses across India. V C M V & Associates LLP, Chennai.",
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

const structuredData = pageJsonLd(seo);

export default function GSTPage() {
  return (
    <PageMain>
      <JsonLd data={structuredData} />
      <VCMVNavbar />
      <GSTClient />
      <Footer />
    </PageMain>
  );
}
