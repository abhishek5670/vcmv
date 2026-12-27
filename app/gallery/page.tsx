import type { Metadata } from "next";
import { buildMetadata, pageJsonLd } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import VCMVNavbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageMain from "@/components/PageMain";
import PageHero from "@/components/PageHero";
import GalleryGrid from "@/components/gallery/GalleryGrid";
import { galleryContent } from "@/content/gallery-content";

const seo = {
  path: "/gallery",
  title: "Gallery | Life at V C M V & Associates LLP, Chennai",
  description:
    "Photos of the V C M V & Associates LLP team: festivals at the office, team outings and our workspace in Nungambakkam, Chennai.",
};

export const metadata: Metadata = buildMetadata(seo);

const structuredData = pageJsonLd(seo);

export default function GalleryPage() {
  return (
    <PageMain>
      <JsonLd data={structuredData} />
      <VCMVNavbar />
      <PageHero {...galleryContent.hero} />
      <section aria-label="Photos" className="bg-vcmv-ivory">
        <div className="mx-auto max-w-[96rem] px-2 py-2 sm:px-6 sm:py-6 md:pb-12">
          <GalleryGrid />
        </div>
      </section>
      <Footer />
    </PageMain>
  );
}
