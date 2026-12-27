import type { Metadata } from "next";
import { buildMetadata, pageJsonLd } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import VCMVNavbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageMain from "@/components/PageMain";
import LegalPage from "@/components/LegalPage";
import { disclaimerContent } from "@/content/legal-content";

const seo = {
  path: "/disclaimer",
  title: "Disclaimer | V C M V & Associates LLP",
  description:
    "Disclaimer for the V C M V & Associates LLP website: general information only, no solicitation, and no client relationship.",
};

export const metadata: Metadata = buildMetadata(seo);

const structuredData = pageJsonLd(seo);

export default function DisclaimerPage() {
  return (
    <PageMain>
      <JsonLd data={structuredData} />
      <VCMVNavbar />
      <LegalPage {...disclaimerContent} />
      <Footer />
    </PageMain>
  );
}
