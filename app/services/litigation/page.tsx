import type { Metadata } from "next";
import { buildMetadata, pageJsonLd } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import VCMVNavbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageMain from "@/components/PageMain";
import LitigationClient from "./LitigationClient";

const seo = {
  path: "/services/litigation",
  title: "Income Tax & GST Notices and Appeals, Chennai | V C M V",
  description:
    "Help with income tax, GST, customs and excise notices: replies, assessments and appeals up to the tribunal. V C M V & Associates LLP, Chennai.",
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
