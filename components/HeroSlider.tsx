"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { heroSlides } from "@/content/site-content";
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { useReducedMotion } from "motion/react";
import Link from "next/link";
import gsap from "gsap";

const STRIPS = 5;
const SLIDE_MS = 7000;

// Brand green deepened towards black, so the photos sit in the site's palette
const SHADE = "color-mix(in srgb, var(--vcmv-charcoal) 65%, black)";
const shade = (pct: number) => `color-mix(in srgb, ${SHADE} ${pct}%, transparent)`;

const controlClass =
  "flex h-12 w-12 cursor-pointer items-center justify-center border border-white/25 text-white transition-colors hover:border-[var(--vcmv-gold)] hover:text-[var(--vcmv-gold)]";

export default function HeroSlider() {
  // Photo on the strips, photo waiting behind them, and the copy on show.
  // They differ only while a transition is running.
  const [stripIndex, setStripIndex] = useState(0);
  const [behindIndex, setBehindIndex] = useState(0);
  const [textIndex, setTextIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const reduceMotion = useReducedMotion();

  const stripsRef = useRef<(HTMLDivElement | null)[]>([]);
  const textRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const busyRef = useRef(false);

  const slide = heroSlides[textIndex];

  const showSlide = useCallback(
    (target: number) => {
      if (busyRef.current) return;
      const index = (target + heroSlides.length) % heroSlides.length;

      if (reduceMotion) {
        setBehindIndex(index);
        setStripIndex(index);
        setTextIndex(index);
        return;
      }

      busyRef.current = true;
      setBehindIndex(index);

      const tl = gsap.timeline({
        onComplete: () => {
          busyRef.current = false;
        },
      });
      timelineRef.current = tl;

      tl.to(textRef.current, { y: -16, autoAlpha: 0, duration: 0.3, ease: "power2.in" }, 0);
      tl.call(() => setTextIndex(index), [], 0.35);
      tl.fromTo(
        textRef.current,
        { y: 20, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, duration: 0.6, ease: "power3.out", immediateRender: false },
        0.5
      );

      stripsRef.current.forEach((strip, i) => {
        tl.to(
          strip,
          { yPercent: i % 2 === 0 ? -100 : 100, duration: 0.9, ease: "power3.inOut" },
          i * 0.06
        );
      });

      // Swap the strip photo while off-screen, then return the strips over the
      // identical photo behind them
      tl.call(() => setStripIndex(index), [], ">");
      tl.set(stripsRef.current, { yPercent: 0 }, ">0.1");
    },
    [reduceMotion]
  );

  useEffect(() => {
    if (!isPlaying || reduceMotion) return;
    const timer = setTimeout(() => showSlide(textIndex + 1), SLIDE_MS);
    return () => clearTimeout(timer);
  }, [isPlaying, reduceMotion, textIndex, showSlide]);

  useEffect(
    () => () => {
      timelineRef.current?.kill();
      busyRef.current = false;
    },
    []
  );

  // Choosing a slide by hand stops the rotation
  const choose = (index: number) => {
    setIsPlaying(false);
    if (index !== textIndex) showSlide(index);
  };

  return (
    <section
      aria-label="Introduction"
      className="relative flex min-h-[100dvh] w-full flex-col overflow-hidden"
      style={{ backgroundColor: SHADE }}
    >
      {/* Photos behind the strips. Decorative: the heading carries the meaning */}
      <div className="absolute inset-0" aria-hidden="true">
        {heroSlides.map((s, i) => (
          <img
            key={s.id}
            src={s.image}
            alt=""
            decoding="async"
            fetchPriority={i === 0 ? "high" : "low"}
            className="absolute inset-0 h-full w-full object-cover saturate-[0.6]"
            style={{ opacity: i === behindIndex ? 1 : 0 }}
          />
        ))}
      </div>

      {/* Current photo, cut into strips that slide apart */}
      <div className="absolute inset-0 flex" aria-hidden="true">
        {Array.from({ length: STRIPS }).map((_, i) => (
          <div
            key={i}
            ref={(el) => {
              stripsRef.current[i] = el;
            }}
            className="relative h-full flex-1 overflow-hidden"
          >
            <img
              src={heroSlides[stripIndex].image}
              alt=""
              className="absolute top-0 h-full max-w-none object-cover saturate-[0.6]"
              // Percentages are of the strip, so this spans exactly the full hero
              style={{ width: `${STRIPS * 100}%`, left: `${i * -100}%` }}
            />
          </div>
        ))}
      </div>

      {/* Brand tint, then extra depth behind the copy, navbar and controls */}
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
        style={{
          backgroundImage: [
            `linear-gradient(to bottom, ${shade(70)} 0%, transparent 22%)`,
            `linear-gradient(to top, ${shade(92)} 0%, transparent 38%)`,
          ].join(", "),
          backgroundColor: shade(30),
        }}
      />
      <div
        className="pointer-events-none absolute inset-0 md:hidden"
        aria-hidden="true"
        style={{ backgroundColor: shade(72) }}
      />
      <div
        className="pointer-events-none absolute inset-0 hidden md:block"
        aria-hidden="true"
        style={{
          backgroundImage: `linear-gradient(to right, ${shade(94)} 0%, ${shade(78)} 38%, transparent 78%)`,
        }}
      />

      <div className="relative z-10 mx-auto flex w-full max-w-[90rem] flex-1 flex-col px-6 md:px-12 lg:px-20">
        <div className="flex flex-1 flex-col justify-center pb-12 pt-32">
          <div className="mb-6 flex items-center gap-4 md:mb-8">
            <span className="h-px w-8 shrink-0 bg-[var(--vcmv-gold)]" aria-hidden="true" />
            <span
              className="text-xs font-medium uppercase tracking-[0.16em] sm:tracking-[0.22em]"
              style={{ fontFamily: "var(--font-inter)", color: "var(--vcmv-gold)" }}
            >
              Chartered Accountants · Chennai
            </span>
          </div>

          <div ref={textRef} className="max-w-3xl">
            <h1
              className="mb-6"
              style={{
                fontSize: "clamp(2.6rem, 5.5vw, 5rem)",
                lineHeight: 1.05,
                letterSpacing: "-0.02em",
                color: "var(--vcmv-ivory)",
              }}
            >
              {slide.heading}{" "}
              <span
                className="block italic"
                style={{ color: "var(--vcmv-gold)", fontWeight: 400 }}
              >
                {slide.headingAccent}
              </span>
            </h1>

            {/* Two lines reserved so the buttons stay put between slides */}
            <p
              className="mb-10 min-h-[3.5em] max-w-md text-base sm:text-lg"
              style={{ color: "var(--vcmv-cream)", fontWeight: 400 }}
            >
              {slide.body}
            </p>

            <div className="flex flex-col gap-3 sm:flex-row">
              <a
                href={slide.ctaHref}
                className="group inline-flex min-h-[3.25rem] items-center justify-center gap-3 border border-[var(--vcmv-gold)] bg-[var(--vcmv-gold)] px-8 text-xs font-semibold uppercase tracking-widest transition-colors hover:border-[var(--vcmv-cream)] hover:bg-[var(--vcmv-cream)]"
                style={{ color: "var(--vcmv-charcoal)", textDecoration: "none" }}
              >
                {slide.cta.replace("→", "").trim()}
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </a>
              <Link
                href="/contact"
                className="inline-flex min-h-[3.25rem] items-center justify-center border border-white/40 px-8 text-xs font-medium uppercase tracking-widest transition-colors hover:border-white hover:bg-white/10"
                style={{ color: "var(--vcmv-ivory)", textDecoration: "none" }}
              >
                Talk to a partner
              </Link>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-white/20 py-6">
          <div className="flex gap-2">
            {heroSlides.map((s, i) => (
              <button
                key={s.id}
                type="button"
                onClick={() => choose(i)}
                className="group flex h-11 cursor-pointer items-center"
                aria-label={`Go to slide ${i + 1}: ${s.heading} ${s.headingAccent}`}
                aria-current={i === textIndex ? "true" : undefined}
              >
                <span
                  className={`block h-0.5 w-5 transition-colors duration-300 min-[400px]:w-8 sm:w-12 ${
                    i === textIndex
                      ? "bg-[var(--vcmv-gold)]"
                      : "bg-white/35 group-hover:bg-white/80"
                  }`}
                />
              </button>
            ))}
          </div>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setIsPlaying((p) => !p)}
              className={`${controlClass} motion-reduce:hidden`}
              aria-label={isPlaying ? "Pause slides" : "Play slides"}
            >
              {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
            </button>
            <button
              type="button"
              onClick={() => choose(textIndex - 1)}
              className={controlClass}
              aria-label="Previous slide"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => choose(textIndex + 1)}
              className={controlClass}
              aria-label="Next slide"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
