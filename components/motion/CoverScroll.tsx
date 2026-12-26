"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/** Holds the opening in place while the next section slides up over it like a sheet. */
export default function CoverScroll({ opening, children }: { opening: React.ReactNode; children: React.ReactNode }) {
  const pin = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  const cover = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = pin.current!;
    // On a screen too short for the whole opening, let it scroll to its end before it is held
    const place = () => {
      el.style.top = `${Math.min(0, document.documentElement.clientHeight - el.offsetHeight)}px`;
    };
    const sizes = new ResizeObserver(place);
    sizes.observe(el);
    sizes.observe(document.documentElement);
    addEventListener("resize", place);

    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(
        inner.current,
        { scale: 1, opacity: 1 },
        {
          scale: 0.92,
          opacity: 0.35,
          ease: "none",
          scrollTrigger: {
            trigger: cover.current,
            // Begins once the end of the opening is on screen, never before the first scroll
            start: () => Math.max(0, el.offsetHeight - window.innerHeight),
            end: "top top",
            scrub: true,
            invalidateOnRefresh: true,
          },
        }
      );
    });
    return () => {
      mm.revert();
      sizes.disconnect();
      removeEventListener("resize", place);
    };
  }, []);

  return (
    <div className="bg-vcmv-charcoal">
      <div ref={pin} className="top-0 overflow-hidden bg-vcmv-ink motion-safe:sticky">
        <div ref={inner} className="origin-[50%_35%] will-change-transform">
          {opening}
        </div>
      </div>
      <div
        ref={cover}
        className="relative z-10 overflow-hidden rounded-t-[2rem] md:rounded-t-[2.75rem]"
      >
        {children}
      </div>
    </div>
  );
}
