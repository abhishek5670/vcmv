import type { Metadata } from "next";
import { buildMetadata, breadcrumbSchema, jsonLd } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import VCMVNavbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import LegalPage from "@/components/LegalPage";
import { disclaimerContent } from "@/content/legal-content";

const seo = {
  path: "/disclaimer",
  title: "Disclaimer | VCMV & Associates LLP",
  description:
    "Disclaimer for the V C M V & Associates LLP website: general information only, no solicitation, and no client relationship.",
};

export const metadata: Metadata = buildMetadata(seo);

const structuredData = jsonLd(breadcrumbSchema([{ name: "Disclaimer", path: seo.path }]));

export default function DisclaimerPage() {
  return (
    <main id="main-content">
      <JsonLd data={structuredData} />
      <VCMVNavbar />
      <LegalPage {...disclaimerContent} />
      <Footer />
    </main>
  );
}
