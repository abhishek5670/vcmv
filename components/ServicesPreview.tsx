"use client";

import HeadingWords from "@/components/motion/HeadingWords";
import { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import CTAButton from "@/components/ui/cta-button";
import { serviceGroups } from "@/content/services-content";

// Same colours as the files in the opening (components/Hero.tsx)
const tones = [
  { panel: "bg-vcmv-taupe", title: "text-vcmv-ivory", text: "text-vcmv-ivory", line: "border-white/25", hover: "hover:text-vcmv-gold" },
  { panel: "bg-vcmv-gold", title: "text-vcmv-charcoal", text: "text-vcmv-charcoal", line: "border-vcmv-charcoal/20", hover: "hover:text-white" },
  { panel: "bg-vcmv-panel", title: "text-vcmv-charcoal", text: "text-vcmv-charcoal", line: "border-vcmv-charcoal/15", hover: "hover:text-vcmv-taupe" },
];

/** Three practice panels that stack over one another on scroll. Idea from React Bits "ScrollStack". */
export default function ServicesPreview() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia(ref);
    // Matches the sticky condition on the panels below
    mm.add("(prefers-reduced-motion: no-preference) and (min-height: 740px)", () => {
      gsap.utils.toArray<HTMLElement>("[data-panel] ul").forEach((list) => {
        gsap.from(list.children, {
          y: 28,
          opacity: 0,
          duration: 0.7,
          stagger: 0.07,
          ease: "power3.out",
          scrollTrigger: { trigger: list, start: "top 88%", once: true },
        });
      });

      const panels = gsap.utils.toArray<HTMLElement>("[data-panel]");
      panels.slice(0, -1).forEach((panel, i) => {
        gsap.to(panel.firstElementChild, {
          scale: 0.94,
          ease: "none",
          scrollTrigger: { trigger: panels[i + 1], start: "top bottom", end: "top 15%", scrub: true },
        });
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <section id="services" className="bg-vcmv-ivory">
      <div className="mx-auto max-w-7xl px-3 pb-10 sm:px-8 md:pb-14 lg:px-12 lg:pb-16">
        <div className="flex flex-col gap-6 px-2 pb-7 sm:px-0 md:flex-row md:items-end md:justify-between md:pb-10">
          <h2 className="max-w-[16ch] text-[clamp(2.1rem,5vw,4rem)]"><HeadingWords text="Thirteen services, three practices." mark="services," /></h2>
          <CTAButton href="/services" variant="outlineDark" className="self-start md:self-auto">
            All services
          </CTAButton>
        </div>

        <div ref={ref} className="space-y-4">
          {serviceGroups.map((group, i) => {
            const tone = tones[i];
            return (
              <div
                key={group.id}
                data-panel
                className="[@media(min-height:740px)]:sticky"
                style={{ top: `calc(6.5rem + ${i * 0.75}rem)` }}
              >
                <div
                  className={`grid origin-top will-change-transform gap-8 rounded-[1.75rem] px-6 py-8 sm:p-10 lg:min-h-[26rem] lg:grid-cols-2 lg:gap-16 lg:p-12 ${tone.panel}`}
                >
                  <div className="flex flex-col lg:justify-between">
                    <h3 className={`text-[clamp(1.9rem,4vw,3.25rem)] ${tone.title}`}>{group.title}</h3>
                    <p className={`mt-3 max-w-[38ch] text-base sm:text-lg ${tone.text}`}>{group.intro}</p>
                  </div>
                  <ul className="self-end">
                    {group.services.map((service) => (
                      <li key={service.href} className={`border-t last:border-b ${tone.line}`}>
                        <Link
                          href={service.href}
                          data-touch
                          className={`group/row flex min-h-13 items-center justify-between gap-4 py-2.5 text-lg font-medium no-underline transition-[color,translate] duration-300 active:opacity-60 data-focus:translate-x-2 sm:text-xl ${tone.title} ${tone.hover}`}
                        >
                          {service.label}
                          <ArrowUpRight
                            aria-hidden="true"
                            className="h-5 w-5 shrink-0 transition-[translate,rotate] duration-300 group-hover/row:-translate-y-0.5 group-hover/row:translate-x-0.5 group-data-focus/row:-translate-x-2 group-data-focus/row:rotate-45"
                          />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
