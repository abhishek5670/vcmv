import type { Metadata } from "next";
import { buildMetadata, breadcrumbSchema, jsonLd, serviceSchema } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import VCMVNavbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import IntlTaxClient from "./IntlTaxClient";

const seo = {
  path: "/services/international-tax",
  title: "International Tax Advisory in India | VCMV Chennai",
  description:
    "Cross-border tax structuring, DTAA treaty advice and international tax planning for companies investing in India or expanding abroad. VCMV, Chennai.",
  keywords: [
    "International Tax Advisory India",
    "Cross-border Tax",
    "Tax Treaty India",
    "Inbound Tax Advisory",
    "Outbound Tax Planning",
    "BEPS India",
  ],
};

export const metadata: Metadata = buildMetadata(seo);

const structuredData = jsonLd(
  serviceSchema({ name: "International Tax Advisory Services in India", description: seo.description, path: seo.path }),
  breadcrumbSchema([
    { name: "Services", path: "/services" },
    { name: "International Tax Advisory Services in India", path: seo.path },
  ])
);

export default function IntlTaxPage() {
  return (
    <main id="main-content">
      <JsonLd data={structuredData} />
      <VCMVNavbar />
      <IntlTaxClient />
      <Footer />
    </main>
  );
}
