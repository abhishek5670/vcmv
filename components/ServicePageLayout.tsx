import type { ReactNode } from "react";
import type { StaticImageData } from "next/image";
import PageHero from "@/components/PageHero";
import ClosingCTA from "@/components/ClosingCTA";
import Faq from "@/components/Faq";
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
        <div className="mx-auto max-w-5xl px-3 pb-8 pt-16 sm:px-8 md:pt-24">
          <h2 className="mb-8 px-2 text-[clamp(1.9rem,4vw,3rem)] sm:px-0 md:mb-12">What we cover</h2>
          <ServiceAccordion sections={sections} />
        </div>
      </section>

      <Faq path={path} />

      <ClosingCTA heading="Ready to discuss your requirements?" cta={ctaText.replace(" →", "")} />
    </>
  );
}
