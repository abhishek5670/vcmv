import type { Metadata } from "next";
import { buildMetadata, breadcrumbSchema, jsonLd, serviceSchema } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import VCMVNavbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import DirectTaxClient from "./DirectTaxClient";

const seo = {
  path: "/services/direct-tax",
  title: "Direct Tax & Corporate Tax Advisory in Chennai | VCMV",
  description:
    "Corporate tax planning, transaction tax advice, TDS compliance and return filing for businesses in India, from VCMV & Associates LLP, Chennai.",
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

const structuredData = jsonLd(
  serviceSchema({ name: "Direct Tax Advisory & Corporate Tax Services", description: seo.description, path: seo.path }),
  breadcrumbSchema([
    { name: "Services", path: "/services" },
    { name: "Direct Tax Advisory & Corporate Tax Services", path: seo.path },
  ])
);

export default function DirectTaxPage() {
  return (
    <main id="main-content">
      <JsonLd data={structuredData} />
      <VCMVNavbar />
      <DirectTaxClient />
      <Footer />
    </main>
  );
}
