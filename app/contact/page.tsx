import type { Metadata } from "next";
import { buildMetadata, breadcrumbSchema, jsonLd } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import VCMVNavbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ContactPageClient from "./ContactPageClient";

const seo = {
  path: "/contact",
  title: "Contact VCMV | Chartered Accountants in Chennai",
  description:
    "Get in touch with V C M V & Associates LLP for tax advisory, assurance, litigation or business advisory requirements. Office in Nungambakkam, Chennai.",
  keywords: [
    "Contact V C M V Associates",
    "CA Firm Chennai Contact",
    "Tax Advisory Contact",
    "V C M V Chennai Office",
    "Nungambakkam CA",
  ],
};

export const metadata: Metadata = buildMetadata(seo);

const structuredData = jsonLd(breadcrumbSchema([{ name: "Contact", path: seo.path }]));

export default function ContactPage() {
  return (
    <main id="main-content">
      <JsonLd data={structuredData} />
      <VCMVNavbar />
      <ContactPageClient />
      <Footer />
    </main>
  );
}
