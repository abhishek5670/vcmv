import type { Metadata } from "next";
import VCMVNavbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageMain from "@/components/PageMain";
import RevealWords from "@/components/motion/RevealWords";
import CTAButton from "@/components/ui/cta-button";

export const metadata: Metadata = {
  title: { absolute: "Page not found | V C M V & Associates LLP" },
  description: "This page may have been moved or removed.",
  robots: { index: false, follow: true, googleBot: { index: false, follow: true } },
};

export default function NotFound() {
  return (
    <PageMain>
      <VCMVNavbar />
      <section className="flex min-h-[80svh] items-center bg-vcmv-charcoal">
        <div className="mx-auto w-full max-w-7xl px-5 pb-16 pt-32 sm:px-8 lg:px-12">
          <h1 className="max-w-[14ch] text-[clamp(2.6rem,7vw,5.5rem)] leading-[1.04] tracking-[-0.03em] text-vcmv-ivory">
            <RevealWords text="We can't find that page." />
          </h1>
          <p className="mt-6 max-w-[44ch] text-lg text-vcmv-cream">
            It may have been moved or removed. Try the homepage, or look through our services.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <CTAButton href="/">Go to homepage</CTAButton>
            <CTAButton href="/services" variant="outlineLight" arrow={false}>
              Explore services
            </CTAButton>
          </div>
        </div>
      </section>
      <Footer />
    </PageMain>
  );
}
