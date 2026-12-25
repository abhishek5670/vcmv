import type { StaticImageData } from "next/image";
import Photo from "@/components/ui/photo";
import Breadcrumbs from "@/components/Breadcrumbs";
import RevealWords from "@/components/motion/RevealWords";

interface PageHeroProps {
  heading: string;
  description?: string;
  /** Wide photo below the title. */
  image?: { src: StaticImageData; alt: string; focus?: string };
}

export default function PageHero({ heading, description, image }: PageHeroProps) {
  // Some headings are passed as JSX attributes, where \n arrives as two characters
  const title = heading.replace(/\\n|\n/g, " ");

  return (
    <section className="bg-vcmv-charcoal">
      <div className="mx-auto max-w-7xl px-5 pb-14 pt-28 sm:px-8 md:pb-20 md:pt-40 lg:px-12">
        <div className="mb-3 md:mb-5">
          <Breadcrumbs />
        </div>
        <div className="grid gap-6 lg:grid-cols-[1.7fr_1fr] lg:items-end lg:gap-16">
          <h1 className="max-w-[18ch] text-[clamp(2.4rem,6vw,4.75rem)] leading-[1.04] tracking-[-0.03em] text-vcmv-ivory">
            <RevealWords text={title} />
          </h1>
          {description && (
            <p
              className="animate-fade-up max-w-[46ch] font-serif text-xl text-vcmv-cream"
              style={{ animationDelay: "300ms" }}
            >
              {description}
            </p>
          )}
        </div>
      </div>
      {image && (
        <div className="mx-auto max-w-[96rem] px-3 pb-3 sm:px-6 sm:pb-6">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[1.75rem] sm:aspect-[21/9]">
            <Photo
              src={image.src}
              alt={image.alt}
              preload
              sizes="(max-width: 640px) 130vw, 96vw"
              className="object-cover"
              style={{ objectPosition: image.focus }}
            />
          </div>
        </div>
      )}
    </section>
  );
}
