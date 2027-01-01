import HeadingWords from "@/components/motion/HeadingWords";
import type { ReactNode } from "react";
import type { StaticImageData } from "next/image";
import PageHero from "@/components/PageHero";
import ClosingCTA from "@/components/ClosingCTA";
import Faq from "@/components/Faq";
import ServiceContact from "@/components/ServiceContact";
import ServicePartners from "@/components/ServicePartners";
import ServiceAccordion, { type ServiceSection } from "@/components/ServiceAccordion";

interface ServicePageLayoutProps {
  path: string;
  heroHeading: string;
  heroDescription: string;
  sections: ServiceSection[];
  ctaText: string;
  children?: ReactNode;
  imageSrc?: StaticImageData;
}

export default function ServicePageLayout({
  path,
  heroHeading,
  heroDescription,
  sections,
  ctaText,
  children,
  imageSrc,
}: ServicePageLayoutProps) {
  return (
    <>
      <PageHero
        heading={heroHeading}
        description={heroDescription}
        image={imageSrc ? { src: imageSrc, alt: "" } : undefined}
      />

      {children}

      <section className="bg-vcmv-ivory">
        <div className="mx-auto max-w-5xl px-3 py-10 sm:px-8 md:py-14 lg:py-16">
          <h2 className="mb-6 px-2 text-[clamp(1.9rem,4vw,3rem)] sm:px-0 md:mb-9"><HeadingWords text="What we cover" /></h2>
          <ServiceAccordion sections={sections} />
        </div>
      </section>

      <ServiceContact path={path} />

      <ServicePartners path={path} />

      <Faq path={path} />

      <ClosingCTA heading="Ready to discuss your requirements?" cta={ctaText.replace(" →", "")} />
    </>
  );
}
