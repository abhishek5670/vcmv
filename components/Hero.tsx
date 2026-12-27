"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useMotionValueEvent, useScroll } from "motion/react";
import { Pause, Play } from "lucide-react";
import RevealWords from "@/components/motion/RevealWords";
import CTAButton from "@/components/ui/cta-button";
import Photo from "@/components/ui/photo";
import { heroContent, heroSlides } from "@/content/site-content";
import { teamPageContent } from "@/content/team-content";
import { cn } from "@/lib/utils";

const count = heroSlides.length;

/** Colour of each file. The three practices keep theirs in the services section further down. */
const colors: Record<string, string> = {
  firm: "bg-vcmv-sand text-vcmv-charcoal",
  tax: "bg-vcmv-taupe text-vcmv-ivory",
  audit: "bg-vcmv-gold text-vcmv-charcoal",
  transactions: "bg-vcmv-panel text-vcmv-charcoal",
};

/**
 * The opening: one photo over the whole screen, with four file tabs along the bottom edge.
 * Pressing a tab pulls that file up over the screen, first its colour and then its photo.
 * It also changes on its own until someone chooses. Motion is in globals.css (.hero-*).
 */
export default function Hero() {
  const [{ active, prev }, setFile] = useState<{ active: number; prev: number | null }>({ active: 0, prev: null });
  const [playing, setPlaying] = useState(true);
  const [held, setHeld] = useState(false);
  const [covered, setCovered] = useState(false);
  // The first photo gets the network to itself; the rest follow
  const [loadRest, setLoadRest] = useState(false);
  const touch = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const id = setTimeout(() => setLoadRest(true), 1200);
    return () => clearTimeout(id);
  }, []);

  // The next section slides over the opening, so it stays "on screen" underneath
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (y) => setCovered(y > window.innerHeight * 0.6));

  const show = (i: number) => setFile((f) => (f.active === i ? f : { active: i, prev: f.active }));
  // Choosing by hand stops the rotation
  const choose = (i: number) => {
    setPlaying(false);
    setLoadRest(true);
    show((i + count) % count);
  };

  const hold = {
    onMouseEnter: () => setHeld(true),
    onMouseLeave: () => setHeld(false),
    onFocus: (e: React.FocusEvent) => setHeld(e.target.matches(":focus-visible")),
    onBlur: () => setHeld(false),
  };

  /** Texts of all files share one place, so nothing below moves when they change */
  const layer = (on: boolean) =>
    cn("col-start-1 row-start-1 transition-opacity", on ? "opacity-100 delay-450 duration-500" : "opacity-0 duration-200");

  return (
    <section
      aria-label="V C M V & Associates LLP"
      className="relative isolate flex min-h-svh flex-col overflow-hidden bg-vcmv-charcoal pt-[5.25rem] text-vcmv-ivory md:pt-28"
      onTouchStart={(e) => {
        touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
      }}
      onTouchEnd={(e) => {
        const from = touch.current;
        touch.current = null;
        if (!from) return;
        const x = e.changedTouches[0].clientX - from.x;
        const y = e.changedTouches[0].clientY - from.y;
        if (Math.abs(x) > 50 && Math.abs(x) > Math.abs(y) * 1.5) choose(active + (x < 0 ? 1 : -1));
      }}
    >
      {heroSlides.map((slide, i) => {
        const on = i === active;
        const ratio = slide.image.width / slide.image.height;
        return (
          <div
            key={slide.id}
            aria-hidden={!on}
            data-on={on || undefined}
            data-pulled={(on && prev !== null) || undefined}
            className={cn("hero-file absolute inset-0", colors[slide.id], on ? "-z-10" : i === prev ? "-z-20" : "invisible -z-30")}
            style={{ "--i": i } as React.CSSProperties}
          >
            <div className="hero-sheet absolute inset-0 overflow-hidden">
              {/* On phones the photo is enlarged around the partners, clear of the headline */}
              <div className={cn("hero-photo absolute inset-0", i === 0 && "max-md:-top-[20%] max-md:-bottom-[10%]")}>
                {(i === 0 || loadRest) && (
                  <Photo
                    src={slide.image}
                    alt={slide.alt}
                    preload={i === 0}
                    sheen={false}
                    sizes={`(max-aspect-ratio: 1/1) ${Math.round(ratio * 90)}vh, 100vw`}
                    className={cn("object-cover", i === 0 && "brightness-125")}
                    style={{ objectPosition: slide.focus }}
                  />
                )}
              </div>
              {/* Darker behind the headline only on phones; from tablet up, the stock photos as a whole */}
              <div
                className={cn(
                  "absolute inset-0 bg-linear-to-b from-vcmv-ink/50 to-transparent md:bg-none",
                  i > 0 ? "from-35% to-60% md:bg-vcmv-ink/40" : "from-38% to-52%"
                )}
              />
              <div className="hero-shade absolute inset-0" />
            </div>
          </div>
        );
      })}

      <div className="mx-auto grid w-full max-w-[112rem] px-5 sm:px-8 lg:px-12">
        {heroSlides.map((slide, i) => {
          const on = i === active;
          const Heading = i === 0 ? "h1" : "h2";
          return (
            <Heading
              key={slide.id}
              inert={!on}
              data-waiting={!on || undefined}
              className={cn(
                layer(on),
                "words max-w-[23ch] text-[clamp(2.2rem,min(12.5vw,7svh),3.75rem)] leading-[0.98] tracking-[-0.04em] text-vcmv-ivory md:text-[min(10.4vw,9svh)] md:leading-[0.96] md:max-lg:max-w-[17ch] lg:text-[min(8vw,14svh,10rem)]"
              )}
            >
              <RevealWords text={slide.heading} delay={prev === null ? 0 : 520} />
            </Heading>
          );
        })}
      </div>

      <div
        {...hold}
        className="relative mx-auto mt-auto grid w-full max-w-[112rem] gap-4 px-5 pb-5 pt-40 sm:px-8 md:pb-8 lg:grid-cols-[1fr_auto] lg:items-end lg:gap-12 lg:px-12"
      >
        <div className="grid items-end max-sm:pr-14">
          {heroSlides.map((slide, i) => (
            <p
              key={slide.id}
              inert={i !== active}
              className={cn(layer(i === active), "max-w-[44ch] text-[1.0625rem] leading-normal text-vcmv-ivory md:text-xl")}
            >
              {slide.body}
            </p>
          ))}
        </div>
        <div className="flex items-center gap-2 sm:gap-3">
          <CTAButton href="/contact" variant="contact" arrow={false} className="whitespace-nowrap max-sm:flex-1 max-sm:px-3">
            {heroContent.cta}
          </CTAButton>
          <div className="grid max-sm:flex-1">
            {heroSlides.map((slide, i) => (
              <Link
                key={slide.id}
                href={slide.link.href}
                inert={i !== active}
                className={cn(
                  layer(i === active),
                  "inline-flex min-h-13 items-center justify-center gap-3 whitespace-nowrap rounded-full border border-white/45 bg-vcmv-ink/45 px-3 py-1 font-medium text-vcmv-ivory no-underline hover:border-white hover:bg-vcmv-ink/70 active:scale-[0.97] sm:px-6",
                  i === 0 && "sm:pl-1.5 sm:pr-5"
                )}
              >
                {i === 0 && (
                  <span className="hidden -space-x-3 sm:flex">
                    {teamPageContent.members.map((m) => (
                      <Image
                        key={m.id}
                        src={m.portrait}
                        alt=""
                        sizes="40px"
                        className="h-10 w-10 rounded-full border-2 border-vcmv-charcoal object-cover object-top"
                      />
                    ))}
                  </span>
                )}
                {slide.link.label}
              </Link>
            ))}
          </div>
          <button
            type="button"
            aria-label={playing ? "Stop changing photos" : "Change photos automatically"}
            onClick={() => setPlaying((p) => !p)}
            className="grid h-11 w-11 shrink-0 cursor-pointer max-sm:absolute max-sm:bottom-[5.6rem] max-sm:right-5 sm:h-13 sm:w-13 place-items-center rounded-full border border-white/45 bg-vcmv-ink/45 transition-colors hover:border-white hover:bg-vcmv-ink/70 motion-reduce:hidden"
          >
            {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
          </button>
        </div>
      </div>

      <ul {...hold} aria-label="Choose a photo and practice" className="mx-auto grid w-full max-w-[112rem] grid-cols-4 items-end gap-1 px-2 sm:gap-2 sm:px-8 lg:px-12">
        {heroSlides.map((slide, i) => {
          const on = i === active;
          return (
            <li key={slide.id} className="hero-tab" style={{ animationDelay: `${500 + i * 90}ms` }}>
              <button
                type="button"
                aria-pressed={on}
                onClick={() => choose(i)}
                className={cn(
                  "group/tab relative block h-15 w-full cursor-pointer overflow-hidden rounded-t-2xl text-left transition-transform duration-500 ease-(--ease-out-quint) focus-visible:-outline-offset-4 focus-visible:outline-current md:h-22 md:rounded-t-3xl xl:h-28",
                  colors[slide.id],
                  on ? "translate-y-0" : "translate-y-2.5 hover:translate-y-1 active:translate-y-0 md:translate-y-5 md:hover:translate-y-2"
                )}
              >
                <span className="flex h-full flex-col justify-center px-2 max-md:items-center md:px-6 md:pb-5">
                  <span className="font-wide text-[1.0625rem] font-medium leading-none md:text-[clamp(1.5rem,2.1vw,2rem)]">
                    {slide.tab}
                  </span>
                  <span className="mt-2 truncate text-[0.95rem] leading-tight opacity-85 max-xl:hidden">{slide.note}</span>
                </span>
                {/* Fills while the file is open, then the next one is pulled up */}
                {on && playing && (
                  <span
                    aria-hidden="true"
                    className="hero-progress absolute inset-x-0 bottom-0 h-1 origin-left bg-current"
                    style={{ animationPlayState: held || covered ? "paused" : "running" }}
                    onAnimationEnd={() => show((active + 1) % count)}
                  />
                )}
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
