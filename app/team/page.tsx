import type { Metadata } from "next";
import { buildMetadata, breadcrumbSchema, jsonLd } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import VCMVNavbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import TeamPageClient from "./TeamPageClient";

const seo = {
  path: "/team",
  title: "Our Partners | Chartered Accountants in Chennai | VCMV",
  description:
    "Meet the partners of VCMV & Associates LLP, Chartered Accountants in Chennai leading tax, transfer pricing, GST, audit and forensic advisory work.",
  keywords: [
    "CA Firm Chennai Partners",
    "Chartered Accountants Chennai",
    "International Tax Expert India",
    "Transfer Pricing Expert India",
    "GST Consultant Chennai",
  ],
};

export const metadata: Metadata = buildMetadata(seo);

const structuredData = jsonLd(breadcrumbSchema([{ name: "Team", path: seo.path }]));

export default function TeamPage() {
  return (
    <main id="main-content">
      <JsonLd data={structuredData} />
      <VCMVNavbar />
      <TeamPageClient />
      <Footer />
    </main>
  );
}
