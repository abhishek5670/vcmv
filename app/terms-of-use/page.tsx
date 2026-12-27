import type { Metadata } from "next";
import { buildMetadata, pageJsonLd } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import VCMVNavbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageMain from "@/components/PageMain";
import LegalPage from "@/components/LegalPage";
import { termsContent } from "@/content/legal-content";

const seo = {
  path: "/terms-of-use",
  title: "Terms of Use | V C M V & Associates LLP",
  description:
    "Terms of Use for the V C M V & Associates LLP website, covering permitted use, enquiries, intellectual property, liability and governing law.",
};

export const metadata: Metadata = buildMetadata(seo);

const structuredData = pageJsonLd(seo);

export default function TermsOfUsePage() {
  return (
    <PageMain>
      <JsonLd data={structuredData} />
      <VCMVNavbar />
      <LegalPage {...termsContent} />
      <Footer />
    </PageMain>
  );
}
