import type { Metadata } from "next";
import { buildMetadata, breadcrumbSchema, jsonLd, serviceSchema } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import VCMVNavbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import IndiaEntryClient from "./IndiaEntryClient";

const seo = {
  path: "/services/india-entry",
  title: "India Entry & Foreign Company Incorporation | VCMV",
  description:
    "Set up in India: subsidiary, branch office and joint venture incorporation, FDI, RBI and FEMA compliance, handled end to end by VCMV, Chennai.",
  keywords: [
    "Foreign Company Incorporation India",
    "India Entry Advisory",
    "FDI Approval RBI",
    "FEMA Compliance CA",
    "Wholly Owned Subsidiary Setup",
    "Liaison Office Branch Office India",
    "Overseas Company Registration Chennai",
    "V C M V",
  ],
};

export const metadata: Metadata = buildMetadata(seo);

const structuredData = jsonLd(
  serviceSchema({ name: "Foreign Company Incorporation & India Entry Advisory", description: seo.description, path: seo.path }),
  breadcrumbSchema([
    { name: "Services", path: "/services" },
    { name: "Foreign Company Incorporation & India Entry Advisory", path: seo.path },
  ])
);

export default function IndiaEntryPage() {
  return (
    <main id="main-content">
      <JsonLd data={structuredData} />
      <VCMVNavbar />
      <IndiaEntryClient />
      <Footer />
    </main>
  );
}
