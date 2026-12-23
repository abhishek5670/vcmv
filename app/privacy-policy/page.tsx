import type { Metadata } from "next";
import { buildMetadata, breadcrumbSchema, jsonLd } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import VCMVNavbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import LegalPage from "@/components/LegalPage";
import { privacyContent } from "@/content/legal-content";

const seo = {
  path: "/privacy-policy",
  title: "Privacy Policy | VCMV & Associates LLP",
  description:
    "Privacy Policy for V C M V & Associates LLP — how we collect, use, and protect your personal information.",
};

export const metadata: Metadata = buildMetadata(seo);

const structuredData = jsonLd(breadcrumbSchema([{ name: "Privacy Policy", path: seo.path }]));

export default function PrivacyPolicyPage() {
  return (
    <main id="main-content">
      <JsonLd data={structuredData} />
      <VCMVNavbar />
      <LegalPage {...privacyContent} />
      <Footer />
    </main>
  );
}
