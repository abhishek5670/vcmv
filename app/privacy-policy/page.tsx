import type { Metadata } from "next";
import { buildMetadata, pageJsonLd } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import VCMVNavbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageMain from "@/components/PageMain";
import LegalPage from "@/components/LegalPage";
import { privacyContent } from "@/content/legal-content";

const seo = {
  path: "/privacy-policy",
  title: "Privacy Policy | V C M V & Associates LLP",
  description:
    "Privacy Policy for V C M V & Associates LLP — how we collect, use, and protect your personal information.",
};

export const metadata: Metadata = buildMetadata(seo);

const structuredData = pageJsonLd(seo);

export default function PrivacyPolicyPage() {
  return (
    <PageMain>
      <JsonLd data={structuredData} />
      <VCMVNavbar />
      <LegalPage {...privacyContent} />
      <Footer />
    </PageMain>
  );
}
