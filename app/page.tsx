import type { Metadata } from "next";
import { buildMetadata, pageJsonLd } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import VCMVNavbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import AboutSection from "@/components/AboutSection";
import ServicesPreview from "@/components/ServicesPreview";
import WhyVCMV from "@/components/WhyVCMV";
import TeamSection from "@/components/TeamSection";
import LifeSection from "@/components/LifeSection";
import ContactStrip from "@/components/ContactStrip";
import ClosingCTA from "@/components/ClosingCTA";
import Footer from "@/components/Footer";
import CoverScroll from "@/components/motion/CoverScroll";
import PageMain from "@/components/PageMain";

const seo = {
  title: "V C M V & Associates LLP | Chartered Accountants in Chennai",
  description:
    "Partner-led CA firm in Chennai. Direct and international tax, transfer pricing, GST, audit, forensic audit, valuation and M&A advisory.",
  path: "/",
};

export const metadata: Metadata = buildMetadata(seo);

export default function HomePage() {
  return (
    <PageMain>
      <JsonLd data={pageJsonLd(seo)} />
      <VCMVNavbar />
      <CoverScroll opening={<Hero />}>
        <AboutSection />
      </CoverScroll>
      <ServicesPreview />
      <ContactStrip question="Have a tax notice, or just a question?" className="bg-vcmv-ivory pb-8 md:pb-12" />
      <WhyVCMV />
      <TeamSection />
      <LifeSection />
      <ClosingCTA />
      <Footer />
    </PageMain>
  );
}
