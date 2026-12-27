import type { Metadata } from "next";
import { buildMetadata, pageJsonLd } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import VCMVNavbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageMain from "@/components/PageMain";
import DirectTaxClient from "./DirectTaxClient";

const seo = {
  path: "/services/direct-tax",
  title: "Income Tax & Corporate Tax Consultants, Chennai | V C M V",
  description:
    "Corporate tax planning, transaction tax advice, TDS compliance and return filing for businesses in India, from V C M V & Associates LLP, Chennai.",
  keywords: [
    "Direct Tax Advisory Chennai",
    "Corporate Tax",
    "Withholding Tax",
    "Tax Returns India",
    "TDS Compliance",
    "MAT",
  ],
};

export const metadata: Metadata = buildMetadata(seo);

const structuredData = pageJsonLd(seo);

export default function DirectTaxPage() {
  return (
    <PageMain>
      <JsonLd data={structuredData} />
      <VCMVNavbar />
      <DirectTaxClient />
      <Footer />
    </PageMain>
  );
}
