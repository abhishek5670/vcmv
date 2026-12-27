import type { Metadata } from "next";
import { buildMetadata, pageJsonLd } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import VCMVNavbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageMain from "@/components/PageMain";
import AboutPageClient from "./AboutPageClient";

const seo = {
  path: "/about",
  title: "About V C M V & Associates LLP | CA Firm in Chennai",
  description:
    "V C M V & Associates LLP is a firm of Chartered Accountants in Nungambakkam, Chennai, founded in 2017. Three partners lead its tax, audit and advisory work.",
  keywords: [
    "About V C M V",
    "Chartered Accountants Chennai",
    "CA Firm Chennai",
    "Tax Advisory Firm",
  ],
};

export const metadata: Metadata = buildMetadata(seo);

const structuredData = pageJsonLd(seo);

export default function AboutPage() {
  return (
    <PageMain>
      <JsonLd data={structuredData} />
      <VCMVNavbar />
      <AboutPageClient />
      <Footer />
    </PageMain>
  );
}
