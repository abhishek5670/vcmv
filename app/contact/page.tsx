import type { Metadata } from "next";
import { buildMetadata, pageJsonLd } from "@/lib/seo";
import Faq from "@/components/Faq";
import JsonLd from "@/components/JsonLd";
import VCMVNavbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageMain from "@/components/PageMain";
import ContactPageClient from "./ContactPageClient";

const seo = {
  path: "/contact",
  title: "Contact V C M V | Chartered Accountants in Chennai",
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

const structuredData = pageJsonLd(seo);

export default function ContactPage() {
  return (
    <PageMain>
      <JsonLd data={structuredData} />
      <VCMVNavbar />
      <ContactPageClient />
      <Faq path={seo.path} />
      <Footer />
    </PageMain>
  );
}
