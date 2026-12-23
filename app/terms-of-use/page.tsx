import type { Metadata } from "next";
import { buildMetadata, breadcrumbSchema, jsonLd } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import VCMVNavbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import LegalPage from "@/components/LegalPage";
import { termsContent } from "@/content/legal-content";

const seo = {
  path: "/terms-of-use",
  title: "Terms of Use | VCMV & Associates LLP",
  description:
    "Terms of Use for the V C M V & Associates LLP website, covering permitted use, enquiries, intellectual property, liability and governing law.",
};

export const metadata: Metadata = buildMetadata(seo);

const structuredData = jsonLd(breadcrumbSchema([{ name: "Terms of Use", path: seo.path }]));

export default function TermsOfUsePage() {
  return (
    <main id="main-content">
      <JsonLd data={structuredData} />
      <VCMVNavbar />
      <LegalPage {...termsContent} />
      <Footer />
    </main>
  );
}
