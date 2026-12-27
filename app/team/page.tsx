import type { Metadata } from "next";
import { buildMetadata, pageJsonLd } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import VCMVNavbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageMain from "@/components/PageMain";
import TeamPageClient from "./TeamPageClient";

const seo = {
  path: "/team",
  title: "Our Partners: Chartered Accountants in Chennai | V C M V",
  description:
    "CA Monish Gupta D, CA Vinay Kumar Jain and CA Rakesh Kumar are the partners of V C M V & Associates LLP, Chartered Accountants in Chennai.",
  keywords: [
    "CA Firm Chennai Partners",
    "Chartered Accountants Chennai",
    "International Tax Expert India",
    "Transfer Pricing Expert India",
    "GST Consultant Chennai",
  ],
};

export const metadata: Metadata = buildMetadata(seo);

const structuredData = pageJsonLd(seo);

export default function TeamPage() {
  return (
    <PageMain>
      <JsonLd data={structuredData} />
      <VCMVNavbar />
      <TeamPageClient />
      <Footer />
    </PageMain>
  );
}
