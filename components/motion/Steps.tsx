"use client";

import HeadingWords from "@/components/motion/HeadingWords";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/** Ordered steps on a dark section, with a line that draws itself as the reader moves down. */
export default function Steps({
  heading,
  steps,
}: {
  heading: string;
  steps: { title: string; description: string }[];
}) {
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia(listRef);
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(
        "[data-line]",
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: { trigger: listRef.current, start: "top 65%", end: "bottom 65%", scrub: true },
        }
      );
    });
    return () => mm.revert();
  }, []);

  return (
    <section className="bg-vcmv-charcoal">
      <div className="mx-auto grid max-w-7xl gap-9 px-5 py-12 sm:px-8 md:py-14 lg:py-16 lg:grid-cols-[1fr_1.3fr] lg:gap-24 lg:px-12">
        <h2 className="max-w-[13ch] text-[clamp(2.1rem,4.6vw,3.6rem)] text-vcmv-ivory lg:sticky lg:top-36 lg:self-start"><HeadingWords text={heading} /></h2>
        <div ref={listRef} className="relative pl-9 md:pl-14">
          <span aria-hidden="true" className="absolute bottom-2 left-[5px] top-3 w-0.5 bg-white/15">
            <span data-line className="block h-full origin-top bg-vcmv-gold" />
          </span>
          <ol className="space-y-8 md:space-y-12">
            {steps.map((step) => (
              <li key={step.title} data-touch className="group/step relative">
                <span
                  aria-hidden="true"
                  className="absolute -left-9 top-2.5 h-3 w-3 rounded-full bg-vcmv-gold ring-8 ring-vcmv-charcoal transition-[scale,box-shadow] duration-500 group-data-focus/step:scale-150 group-data-focus/step:shadow-[0_0_24px_6px_var(--vcmv-gold)] md:-left-14"
                />
                <h3 className="text-[clamp(1.6rem,3vw,2.4rem)] text-vcmv-ivory transition-colors duration-500 group-data-focus/step:text-vcmv-gold">{step.title}</h3>
                <p className="mt-3 max-w-[48ch] text-lg text-vcmv-cream">{step.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
