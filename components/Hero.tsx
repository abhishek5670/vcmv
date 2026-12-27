"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useInView } from "motion/react";
import { ArrowUpRight, Pause, Play } from "lucide-react";
import { MarkLine } from "@/components/motion/RevealWords";
import CTAButton from "@/components/ui/cta-button";
import Photo from "@/components/ui/photo";
import { heroContent, heroSlides } from "@/content/site-content";
import { serviceGroups } from "@/content/services-content";
import { teamPageContent } from "@/content/team-content";
import { cn } from "@/lib/utils";

const count = heroSlides.length;

/** Where a slide leads: the partners, or every service in that practice. */
function SlideLinks({ id, className }: { id: string; className?: string }) {
  const group = serviceGroups.find((g) => g.id === id);
  const pill =
    "inline-flex min-h-11 items-center rounded-full font-medium no-underline transition-colors duration-300 max-sm:border max-sm:border-white/20 max-sm:bg-white/10 max-sm:text-vcmv-ivory sm:bg-vcmv-sand sm:text-vcmv-charcoal sm:hover:bg-vcmv-brass";

  return (
    <ul className={cn("flex flex-wrap gap-1.5 sm:gap-2", className)}>
      {group ? (
        group.services.map((service) => (
          <li key={service.href}>
            <Link
              href={service.href}
              aria-label={service.label}
              className={cn(pill, "gap-1.5 px-3 text-[0.9rem] min-[380px]:px-3.5 sm:px-4 sm:text-[0.95rem]")}
            >
              <span className="sm:hidden">{service.short}</span>
              <span className="max-sm:hidden">{service.label}</span>
              <ArrowUpRight aria-hidden="true" className="h-4 w-4 max-sm:hidden" />
            </Link>
          </li>
        ))
      ) : (
        <li>
          <Link href="/team" className={cn(pill, "gap-2.5 py-1 pl-1 pr-4 text-[0.95rem] sm:gap-3 sm:py-2 sm:pl-2 sm:pr-5 sm:text-base")}>
            <span className="flex -space-x-3">
              {teamPageContent.members.map((m) => (
                <Image
                  key={m.id}
                  src={m.portrait}
                  alt=""
                  sizes="48px"
                  className="h-9 w-9 rounded-full border-2 border-vcmv-sand object-cover object-top sm:h-11 sm:w-11"
                />
              ))}
            </span>
            Meet the partners
            <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </li>
      )}
    </ul>
  );
}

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
      <div className="mx-auto flex max-w-[96rem] flex-col px-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] min-h-svh sm:px-8 sm:pb-6 sm:pt-28 lg:px-12 lg:pb-8 lg:pt-28">
        <div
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
          className="flex flex-1 flex-col sm:grid sm:content-center sm:gap-8 lg:content-stretch lg:grid-cols-[minmax(0,1fr)_minmax(0,1.08fr)] lg:gap-14 xl:gap-20"
        >
          {/* Phones: the words sit on the fade at the foot of the photo */}
          <div className="relative z-30 flex flex-col max-sm:-mt-16 lg:justify-center">
            <div className="grid max-sm:items-end lg:items-end">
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
                    <Heading className="max-w-[17ch] text-[clamp(1.95rem,10vw,2.45rem)] sm:text-[clamp(2.45rem,4.7vw,4.75rem)] leading-[1.03] tracking-[-0.03em] text-vcmv-ivory">
                      {slide.heading.split(" ").map((word, n) => (
                        <span key={n}>
                          {n > 0 && " "}
                          {/* Hyphenated words stay in one piece */}
                          <span className="relative inline-block whitespace-nowrap">
                            {word}
                            {on && word === slide.mark && <MarkLine delay={700} />}
                          </span>
                        </span>
                      ))}
                    </Heading>
                    <p className="mt-3 max-w-[44ch] text-[1.0625rem] leading-normal text-vcmv-cream sm:mt-5 sm:text-xl sm:leading-relaxed lg:mt-7">
                      {slide.body}
                    </p>
                    <SlideLinks id={slide.id} className="mt-4 sm:hidden" />
                  </div>
                );
              })}
            </div>
            <div className="mt-5 flex gap-2.5 sm:mt-7 sm:gap-3 lg:mt-9">
              <CTAButton href="/contact" variant="contact" className="max-sm:flex-1 max-sm:whitespace-nowrap max-sm:px-2 max-sm:text-[0.95rem] max-sm:[&_svg]:hidden">
                {heroContent.cta}
              </CTAButton>
              <CTAButton
                href="#services"
                variant="outlineLight"
                arrow={false}
                className="max-sm:flex-1 max-sm:whitespace-nowrap max-sm:px-2 max-sm:text-[0.95rem]"
              >
                {heroContent.secondaryCta}
              </CTAButton>
            </div>
          </div>

          <div
            {...hold}
            className="relative overflow-hidden bg-vcmv-charcoal max-sm:order-first max-sm:-mx-5 max-sm:min-h-60 max-sm:flex-1 sm:aspect-[3/2] sm:rounded-[1.75rem] sm:bg-vcmv-taupe/40 lg:self-center"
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
                      // Phones: a tall crop would cut people off at the sides, so the team photo keeps its shape
                      i === 0 && "max-sm:top-auto max-sm:h-[min(100%,24rem)]",
                      on ? "scale-100 duration-1800" : "scale-110 duration-0 delay-1100"
                    )}
                  >
                    {(i === 0 || loadRest) && (
                      <Photo
                        src={slide.image}
                        alt={slide.alt}
                        preload={i === 0}
                        sizes="(max-width: 639px) 150vw, (max-width: 1023px) 100vw, 52vw"
                        className="object-cover"
                        style={{ objectPosition: slide.focus }}
                      />
                    )}
                    {i === 0 && (
                      <div className="absolute inset-x-0 -top-px h-1/3 bg-linear-to-b from-vcmv-charcoal to-transparent sm:hidden" />
                    )}
                  </div>
                  <div className="absolute inset-x-0 bottom-0 hidden h-2/5 bg-linear-to-t from-vcmv-ink/75 to-transparent sm:block" />
                </div>
              );
            })}

            <div className="absolute inset-x-0 -bottom-px top-0 z-20 bg-[linear-gradient(to_bottom,var(--vcmv-charcoal)_2%,color-mix(in_srgb,var(--vcmv-charcoal)_72%,transparent)_17%,transparent_36%,transparent_60%,var(--vcmv-charcoal)_94%)] sm:hidden" />

            {/* What sits on the photo: the partners, or that practice's services */}
            <div className="absolute inset-x-0 bottom-0 z-30 hidden items-end sm:grid">
              {heroSlides.map((slide, i) => {
                const on = i === active;
                return (
                  <div
                    key={slide.id}
                    inert={!on}
                    className={cn(
                      "col-start-1 row-start-1 min-w-0 transition-[opacity,translate] ease-(--ease-out-quint)",
                      on ? "opacity-100 delay-500 duration-700" : "translate-y-4 opacity-0 duration-200"
                    )}
                  >
                    <SlideLinks id={slide.id} className="p-6 lg:p-8" />
                  </div>
                );
              })}
            </div>

            <button
              type="button"
              aria-label={playing ? "Pause rotation" : "Play rotation"}
              onClick={() => setPlaying((p) => !p)}
              className="absolute right-4 top-4 z-30 hidden h-11 w-11 cursor-pointer place-items-center rounded-full bg-vcmv-ink/70 text-vcmv-ivory transition-colors hover:bg-vcmv-ink sm:grid motion-reduce:hidden"
            >
              {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
            </button>
          </div>
        </div>

        <div {...hold} className="mt-5 grid grid-cols-[1.3fr_1fr_1fr_1fr_2.75rem] gap-2.5 sm:grid-cols-4 sm:gap-4 lg:mt-8 lg:gap-6">
          {heroSlides.map((slide, i) => {
            const on = i === active;
            return (
              <button
                key={slide.id}
                type="button"
                aria-current={on}
                onClick={() => choose(i)}
                className="group/tab min-h-11 cursor-pointer text-left"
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
          <button
            type="button"
            aria-label={playing ? "Pause rotation" : "Play rotation"}
            onClick={() => setPlaying((p) => !p)}
            className="grid h-11 w-11 cursor-pointer place-items-center self-center rounded-full border border-white/20 text-vcmv-ivory motion-reduce:hidden sm:hidden"
          >
            {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
          </button>
        </div>
      </div>
    </section>
  );
}
