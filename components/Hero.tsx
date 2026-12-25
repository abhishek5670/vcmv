"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useInView } from "motion/react";
import { ArrowUpRight, Pause, Play } from "lucide-react";
import CTAButton from "@/components/ui/cta-button";
import Photo from "@/components/ui/photo";
import { heroContent, heroSlides } from "@/content/site-content";
import { serviceGroups } from "@/content/services-content";
import { teamPageContent } from "@/content/team-content";
import { cn } from "@/lib/utils";

const count = heroSlides.length;

/** Four-part opening: the firm, then each practice with its photo and services. */
export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { amount: 0.3 });
  const swipeStart = useRef<{ x: number; y: number } | null>(null);
  const [{ active, previous }, setSlide] = useState({ active: 0, previous: 0 });
  const [playing, setPlaying] = useState(true);
  const [held, setHeld] = useState(false);
  // The first photo gets the network to itself; the rest follow
  const [loadRest, setLoadRest] = useState(false);

  useEffect(() => {
    const id = setTimeout(() => setLoadRest(true), 1200);
    return () => clearTimeout(id);
  }, []);

  const show = (i: number) => {
    setLoadRest(true);
    setSlide((s) => {
      const next = (i + count) % count;
      return next === s.active ? s : { active: next, previous: s.active };
    });
  };
  // Choosing a part by hand stops the rotation
  const choose = (i: number) => {
    setPlaying(false);
    show(i);
  };
  const hold = {
    onMouseEnter: () => setHeld(true),
    onMouseLeave: () => setHeld(false),
    onFocus: () => setHeld(true),
    onBlur: () => setHeld(false),
  };

  return (
    <section
      ref={ref}
      aria-roledescription="carousel"
      aria-label="V C M V and its practices"
      className="overflow-hidden bg-vcmv-charcoal"
    >
      <div className="mx-auto flex max-w-[96rem] flex-col px-5 pb-6 pt-24 sm:px-8 sm:pt-28 lg:min-h-[min(100svh,60rem)] lg:px-12 lg:pb-8 lg:pt-28">
        <div className="grid flex-1 gap-6 sm:gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.08fr)] lg:gap-14 xl:gap-20">
          <div className="flex flex-col lg:justify-center">
            <div className="grid lg:items-end">
              {heroSlides.map((slide, i) => {
                const Heading = i === 0 ? "h1" : "h2";
                const on = i === active;
                return (
                  <div
                    key={slide.id}
                    role="group"
                    aria-roledescription="slide"
                    aria-label={`${i + 1} of ${count}: ${slide.tab}`}
                    inert={!on}
                    className={cn(
                      "col-start-1 row-start-1 transition-[opacity,translate] ease-(--ease-out-quint)",
                      on ? "opacity-100 delay-200 duration-900" : "translate-y-5 opacity-0 duration-300"
                    )}
                  >
                    <Heading className="max-w-[17ch] text-[clamp(2.45rem,4.7vw,4.75rem)] leading-[1.03] tracking-[-0.03em] text-vcmv-ivory">
                      {/* Hyphenated words stay in one piece */}
                      {slide.heading.split(/(\S+-\S+)/).map((part, n) =>
                        n % 2 ? (
                          <span key={n} className="whitespace-nowrap">
                            {part}
                          </span>
                        ) : (
                          part
                        )
                      )}
                    </Heading>
                    <p className="mt-5 max-w-[44ch] font-serif text-xl leading-relaxed text-vcmv-cream lg:mt-7">
                      {slide.body}
                    </p>
                  </div>
                );
              })}
            </div>
            <div className="mt-7 flex gap-3 lg:mt-9">
              <CTAButton href="/contact" className="max-sm:flex-1 max-sm:px-4 max-sm:[&_svg]:hidden">
                {heroContent.cta}
              </CTAButton>
              <CTAButton
                href="#services"
                variant="outlineLight"
                arrow={false}
                className="max-sm:flex-1 max-sm:px-4"
              >
                {heroContent.secondaryCta}
              </CTAButton>
            </div>
          </div>

          <div
            {...hold}
            onTouchStart={(e) => {
              swipeStart.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
            }}
            onTouchEnd={(e) => {
              if (!swipeStart.current) return;
              const x = e.changedTouches[0].clientX - swipeStart.current.x;
              const y = e.changedTouches[0].clientY - swipeStart.current.y;
              swipeStart.current = null;
              if (Math.abs(x) > 45 && Math.abs(x) > Math.abs(y) * 1.5) choose(active + (x < 0 ? 1 : -1));
            }}
            className="relative aspect-[4/3] overflow-hidden rounded-[1.75rem] bg-vcmv-taupe/40 sm:aspect-[16/10] lg:aspect-auto lg:min-h-[26rem]"
          >
            {heroSlides.map((slide, i) => {
              const on = i === active;
              return (
                <div
                  key={slide.id}
                  aria-hidden={!on}
                  className={cn(
                    "absolute inset-0 overflow-hidden",
                    on && "z-20 transition-[clip-path] duration-1100 ease-(--ease-in-out-soft)",
                    !on && i === previous && "z-10",
                    !on && i !== previous && "invisible"
                  )}
                  style={{ clipPath: on || i === previous ? "inset(0 0 0 0)" : "inset(0 0 0 100%)" }}
                >
                  <div
                    className={cn(
                      "absolute inset-0 transition-transform ease-(--ease-out-quint)",
                      on ? "scale-100 duration-1800" : "scale-110 duration-0 delay-1100"
                    )}
                  >
                    {(i === 0 || loadRest) && (
                      <Photo
                        src={slide.image}
                        alt={slide.alt}
                        preload={i === 0}
                        sizes="(max-width: 1023px) 100vw, 52vw"
                        className="object-cover"
                        style={{ objectPosition: slide.focus }}
                      />
                    )}
                  </div>
                  <div className="absolute inset-x-0 bottom-0 h-3/5 bg-linear-to-t from-vcmv-ink/85 to-transparent" />
                </div>
              );
            })}

            {/* What sits on the photo: the partners, or that practice's services */}
            <div className="absolute inset-x-0 bottom-0 z-30 grid items-end">
              {heroSlides.map((slide, i) => {
                const on = i === active;
                const group = serviceGroups.find((g) => g.id === slide.id);
                return (
                  <div
                    key={slide.id}
                    inert={!on}
                    className={cn(
                      "col-start-1 row-start-1 min-w-0 transition-[opacity,translate] ease-(--ease-out-quint)",
                      on ? "opacity-100 delay-500 duration-700" : "translate-y-4 opacity-0 duration-200"
                    )}
                  >
                    {group ? (
                      <ul className="no-scrollbar flex gap-2 overflow-x-auto p-4 sm:flex-wrap sm:p-6 lg:p-8">
                        {group.services.map((service) => (
                          <li key={service.href} className="shrink-0">
                            <Link
                              href={service.href}
                              className="flex min-h-11 items-center gap-1.5 rounded-full bg-vcmv-sand px-4 text-[0.95rem] font-medium text-vcmv-charcoal no-underline transition-colors duration-300 hover:bg-vcmv-brass"
                            >
                              {service.label}
                              <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                            </Link>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <Link
                        href="/team"
                        className="group/partners m-4 inline-flex items-center gap-3 rounded-full bg-vcmv-sand py-2 pl-2 pr-5 font-medium text-vcmv-charcoal no-underline transition-colors duration-300 hover:bg-vcmv-brass sm:m-6 lg:m-8"
                      >
                        <span className="flex -space-x-3">
                          {teamPageContent.members.map((m) => (
                            <Image
                              key={m.id}
                              src={m.portrait}
                              alt=""
                              sizes="48px"
                              className="h-11 w-11 rounded-full border-2 border-vcmv-sand object-cover object-top"
                            />
                          ))}
                        </span>
                        Meet the partners
                        <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                      </Link>
                    )}
                  </div>
                );
              })}
            </div>

            <button
              type="button"
              aria-label={playing ? "Pause rotation" : "Play rotation"}
              onClick={() => setPlaying((p) => !p)}
              className="absolute right-4 top-4 z-30 grid h-11 w-11 cursor-pointer place-items-center rounded-full bg-vcmv-ink/70 text-vcmv-ivory transition-colors hover:bg-vcmv-ink motion-reduce:hidden"
            >
              {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
            </button>
          </div>
        </div>

        <div {...hold} className="mt-5 grid grid-cols-4 gap-2 sm:gap-4 lg:mt-8 lg:gap-6">
          {heroSlides.map((slide, i) => {
            const on = i === active;
            return (
              <button
                key={slide.id}
                type="button"
                aria-current={on}
                onClick={() => choose(i)}
                className="group/tab min-h-12 cursor-pointer text-left"
              >
                <span className="relative block h-0.5 overflow-hidden rounded-full bg-white/20">
                  {on && (
                    <span
                      key={`${active}-${playing}`}
                      onAnimationEnd={() => playing && show(active + 1)}
                      className={cn(
                        "absolute inset-0 origin-left bg-vcmv-brass",
                        playing && "motion-safe:animate-hero-progress"
                      )}
                      style={{ animationPlayState: held || !inView ? "paused" : "running" }}
                    />
                  )}
                </span>
                <span
                  className={cn(
                    "mt-3 block font-wide text-base font-medium leading-tight transition-colors duration-300 sm:text-lg lg:text-xl",
                    on ? "text-vcmv-ivory" : "text-vcmv-cream/75 group-hover/tab:text-vcmv-ivory"
                  )}
                >
                  {slide.tab}
                </span>
                <span className="mt-1 hidden text-[0.95rem] leading-snug text-vcmv-cream/75 lg:block">
                  {slide.note}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
