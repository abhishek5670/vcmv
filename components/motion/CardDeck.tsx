"use client";

import { Children, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Cards in a row on larger screens. On phones they form a deck: each card holds near the top
 * while the next one slides over it, and the one behind tilts and steps back.
 * No ancestor may use overflow-hidden, which would stop the cards from holding (use overflow-clip).
 */
export default function CardDeck({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLUListElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia(ref);
    // Matches the sticky condition below
    mm.add("(max-width: 767px) and (min-height: 600px) and (prefers-reduced-motion: no-preference)", () => {
      const cards = gsap.utils.toArray<HTMLElement>("[data-card]");
      cards.slice(0, -1).forEach((card, i) => {
        gsap.to(card.firstElementChild, {
          scale: 0.93,
          rotate: i % 2 ? 1.6 : -1.6,
          ease: "none",
          scrollTrigger: { trigger: cards[i + 1], start: "top bottom", end: "top 20%", scrub: true },
        });
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <ul ref={ref} className={className}>
      {Children.map(children, (child, i) => (
        <li
          data-card
          className="motion-safe:max-md:[@media(min-height:600px)]:sticky"
          style={{ top: `calc(4.75rem + ${i * 0.6}rem)` }}
        >
          <div className="origin-top">{child}</div>
        </li>
      ))}
    </ul>
  );
}
