import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import VCMVNavbar from "@/components/Navbar";
import HeroSlider from "@/components/HeroSlider";
import AboutSection from "@/components/AboutSection";
import ServicesPreview from "@/components/ServicesPreview";
import WhyVCMV from "@/components/WhyVCMV";
import TeamSection from "@/components/TeamSection";
import ClosingCTA from "@/components/ClosingCTA";
import Footer from "@/components/Footer";

export const metadata: Metadata = buildMetadata({
  title: "VCMV & Associates LLP | Chartered Accountants in Chennai",
  description:
    "Chennai CA firm founded by Big4 alumni. Direct and international tax, transfer pricing, GST, audit, forensic audit, valuation and M&A advisory.",
  path: "/",
});

export default function HomePage() {
  return (
    <main id="main-content">
      {/* Sticky fixed navbar */}
      <VCMVNavbar />

      {/* Split-layout hero with image collage */}
      <HeroSlider />

      {/* About / Who We Are — split editorial */}
      <AboutSection />

      {/* Services — dark grid with hover accents */}
      <ServicesPreview />

      {/* Why VCMV — 4 pillars */}
      <WhyVCMV />

      {/* Team — leadership profiles */}
      <TeamSection />

      {/* Closing CTA — dark premium */}
      <ClosingCTA />

      {/* Footer — split nav/contact + oversized wordmark */}
      <Footer />
    </main>
  );
}

