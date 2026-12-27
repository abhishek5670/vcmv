import type { Metadata } from "next";
import { buildMetadata, pageJsonLd } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import VCMVNavbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageMain from "@/components/PageMain";
import IndiaEntryClient from "./IndiaEntryClient";

const seo = {
  path: "/services/india-entry",
  title: "Foreign Company Registration & India Entry | V C M V",
  description:
    "Set up in India: wholly owned subsidiary, branch or liaison office, joint venture, FDI, RBI and FEMA compliance. V C M V & Associates LLP, Chennai.",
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

const structuredData = pageJsonLd(seo);

export default function IndiaEntryPage() {
  return (
    <PageMain>
      <JsonLd data={structuredData} />
      <VCMVNavbar />
      <IndiaEntryClient />
      <Footer />
    </PageMain>
  );
}
