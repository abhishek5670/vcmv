import type { Metadata } from "next";
import { buildMetadata, pageJsonLd } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import VCMVNavbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageMain from "@/components/PageMain";
import ExpatriatesClient from "./ExpatriatesClient";

const seo = {
  path: "/services/expatriates",
  title: "Expatriate Tax Services in Chennai, India | V C M V",
  description:
    "Tax and regulatory support for expatriates on assignment in India: PAN, FRRO and visa formalities, withholding and tax equalisation. V C M V, Chennai.",
  keywords: [
    "Expatriate Tax India",
    "Expat Tax Services",
    "FRRO Registration",
    "Tax Equalization India",
    "International Secondment India",
  ],
};

export const metadata: Metadata = buildMetadata(seo);

const structuredData = pageJsonLd(seo);

export default function ExpatriatesPage() {
  return (
    <PageMain>
      <JsonLd data={structuredData} />
      <VCMVNavbar />
      <ExpatriatesClient />
      <Footer />
    </PageMain>
  );
}
