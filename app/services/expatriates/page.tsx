import type { Metadata } from "next";
import { buildMetadata, breadcrumbSchema, jsonLd, serviceSchema } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import VCMVNavbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ExpatriatesClient from "./ExpatriatesClient";

const seo = {
  path: "/services/expatriates",
  title: "Expatriate Tax Services in India | VCMV Chennai",
  description:
    "Tax and regulatory support for expatriates on assignment in India: PAN, FRRO and visa formalities, withholding and tax equalisation. VCMV, Chennai.",
  keywords: [
    "Expatriate Tax India",
    "Expat Tax Services",
    "FRRO Registration",
    "Tax Equalization India",
    "International Secondment India",
  ],
};

export const metadata: Metadata = buildMetadata(seo);

const structuredData = jsonLd(
  serviceSchema({ name: "Expatriate Tax Services India", description: seo.description, path: seo.path }),
  breadcrumbSchema([
    { name: "Services", path: "/services" },
    { name: "Expatriate Tax Services India", path: seo.path },
  ])
);

export default function ExpatriatesPage() {
  return (
    <main id="main-content">
      <JsonLd data={structuredData} />
      <VCMVNavbar />
      <ExpatriatesClient />
      <Footer />
    </main>
  );
}
