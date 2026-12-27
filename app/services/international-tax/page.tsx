import type { Metadata } from "next";
import { buildMetadata, pageJsonLd } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import VCMVNavbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageMain from "@/components/PageMain";
import IntlTaxClient from "./IntlTaxClient";

const seo = {
  path: "/services/international-tax",
  title: "International Tax & DTAA Advisory in Chennai | V C M V",
  description:
    "Cross-border tax structuring, DTAA treaty advice and international tax planning for companies investing in India or expanding abroad. V C M V, Chennai.",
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

const structuredData = pageJsonLd(seo);

export default function IntlTaxPage() {
  return (
    <PageMain>
      <JsonLd data={structuredData} />
      <VCMVNavbar />
      <IntlTaxClient />
      <Footer />
    </PageMain>
  );
}
