"use client";

import HeadingWords from "@/components/motion/HeadingWords";
import { useEffect, useRef } from "react";
import Photo from "@/components/ui/photo";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import CTAButton from "@/components/ui/cta-button";
import { galleryPhotos } from "@/content/gallery-content";

const pick = (ids: string[]) => ids.map((id) => galleryPhotos.find((p) => p.id === id)!);
const rows = [
  pick(["festive-office", "team-festival", "sports-day", "onam"]),
  pick(["office-puja", "festival-selfie", "office-lights", "garden-outing"]),
];

/** Two rows of team photos that drift in opposite directions as the page scrolls. */
export default function LifeSection() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia(ref);
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.utils.toArray<HTMLElement>("[data-row]").forEach((row, i) => {
        const travel = () => -Math.max(0, row.scrollWidth - window.innerWidth);
        gsap.fromTo(
          row,
          { x: () => (i % 2 ? travel() : 0) },
          {
            x: () => (i % 2 ? 0 : travel()),
            ease: "none",
            scrollTrigger: {
              trigger: ref.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.6,
              invalidateOnRefresh: true,
            },
          }
        );
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <section aria-labelledby="life-heading" className="overflow-hidden bg-vcmv-charcoal py-12 md:py-14 lg:py-16">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 sm:px-8 md:flex-row md:items-end md:justify-between lg:px-12">
        <div>
          <h2 id="life-heading" className="max-w-[16ch] text-[clamp(2.1rem,5vw,4rem)] text-vcmv-ivory"><HeadingWords text="The people behind the paperwork." mark="people" /></h2>
          <p className="mt-4 max-w-[44ch] text-lg text-vcmv-cream">
            Festivals at the office, team dinners and the odd game of cricket.
          </p>
        </div>
        <CTAButton href="/gallery" className="self-start md:self-auto">
          See the gallery
        </CTAButton>
      </div>

      <div ref={ref} className="mt-8 space-y-3 md:mt-10 md:space-y-5">
        {rows.map((photos, r) => (
          <div key={r} className="motion-reduce:overflow-x-auto">
            <ul data-row className="flex w-max gap-3 px-3 will-change-transform md:gap-5 md:px-5">
              {photos.map((photo) => (
                <li
                  key={photo.id}
                  className="relative h-52 overflow-hidden rounded-2xl sm:h-64 lg:h-80"
                  style={{ aspectRatio: Math.min(photo.src.width / photo.src.height, 1.7) }}
                >
                  <Photo
                    src={photo.src}
                    alt={photo.alt}
                    sizes="(max-width: 640px) 430px, 660px"
                    className="object-cover"
                  />
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
