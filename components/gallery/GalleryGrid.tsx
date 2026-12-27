"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import Photo from "@/components/ui/photo";
import Reveal from "@/components/motion/Reveal";
import { galleryPhotos } from "@/content/gallery-content";

const control =
  "grid h-12 w-12 cursor-pointer place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/25";

/** Photo grid with a full-screen viewer. Grid idea from React Bits "Masonry". */
export default function GalleryGrid() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const reduce = useReducedMotion();
  // Which way the viewer last moved, so photos leave and arrive from the right side
  const [direction, setDirection] = useState(1);
  const [index, setIndex] = useState<number | null>(null);
  const isOpen = index !== null;
  const photo = isOpen ? galleryPhotos[index] : null;

  const step = (by: number) => {
    setDirection(by);
    setIndex((i) => (i === null ? i : (i + by + galleryPhotos.length) % galleryPhotos.length));
  };

  // showModal traps focus, closes on Escape and returns focus to the photo that opened it
  useEffect(() => {
    if (!isOpen) return;
    const root = document.documentElement;
    const previous = root.style.overflow;
    dialogRef.current?.showModal();
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = previous;
    };
  }, [isOpen]);

  return (
    <>
      <ul className="grid grid-cols-2 gap-2 md:auto-rows-[clamp(13rem,23vw,21rem)] md:grid-cols-12 md:gap-4">
        {galleryPhotos.map((item, i) => (
          <li key={item.id} className={item.layout}>
            <Reveal className="h-full">
              <button
                type="button"
                data-touch
                onClick={() => setIndex(i)}
                className="group/photo relative block h-full w-full cursor-zoom-in overflow-hidden rounded-2xl bg-vcmv-cream transition-[scale] duration-300 active:scale-[0.97] md:rounded-[1.5rem]"
              >
                <Photo
                  src={item.src}
                  alt={item.alt}
                  preload={i === 0}
                  sizes={
                    /(^|\s)col-span-2|col-span-(6|7|8)/.test(item.layout)
                      ? "(max-width: 767px) 115vw, 66vw"
                      : "(max-width: 767px) 80vw, 45vw"
                  }
                  className="object-cover transition-transform duration-1000 ease-(--ease-out-quint) group-hover/photo:scale-[1.04] group-data-focus/photo:scale-[1.08]"
                  style={{ objectPosition: item.focus }}
                />
              </button>
            </Reveal>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        data-lenis-prevent
        aria-label="Photo viewer"
        onClose={() => setIndex(null)}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
        className="m-0 h-dvh max-h-none w-screen max-w-none bg-transparent p-0 backdrop:bg-[color-mix(in_srgb,var(--vcmv-charcoal)_45%,black)]/95"
      >
        {photo && (
          <div className="flex h-full flex-col gap-3 p-3 sm:p-6">
            <div className="flex items-center justify-between text-white">
              <p className="pl-2 tabular-nums">
                {index! + 1} of {galleryPhotos.length}
              </p>
              <button
                type="button"
                aria-label="Close photo viewer"
                onClick={() => dialogRef.current?.close()}
                className={control}
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* The photo follows the finger: sideways changes photo, down closes */}
            <div className="relative min-h-0 flex-1 overflow-hidden">
              <AnimatePresence initial={false} custom={direction}>
                <motion.div
                  key={photo.id}
                  custom={direction}
                  variants={{
                    enter: (d: number) => (reduce ? { opacity: 0 } : { x: `${d * 100}%`, opacity: 0.4 }),
                    show: { x: 0, y: 0, opacity: 1 },
                    leave: (d: number) => (reduce ? { opacity: 0 } : { x: `${d * -100}%`, opacity: 0.4 }),
                  }}
                  initial="enter"
                  animate="show"
                  exit="leave"
                  transition={reduce ? { duration: 0.15 } : { type: "spring", stiffness: 320, damping: 36 }}
                  drag
                  dragDirectionLock
                  dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
                  dragElastic={{ left: 0.9, right: 0.9, top: 0.1, bottom: 0.9 }}
                  onDragEnd={(_, { offset, velocity }) => {
                    if (Math.abs(offset.y) > Math.abs(offset.x)) {
                      if (offset.y > 110 || (offset.y > 30 && velocity.y > 500)) dialogRef.current?.close();
                    } else if (Math.abs(offset.x) > 70 || (Math.abs(offset.x) > 20 && Math.abs(velocity.x) > 400)) {
                      step(offset.x < 0 ? 1 : -1);
                    }
                  }}
                  className="absolute inset-0 cursor-grab active:cursor-grabbing"
                >
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    placeholder="blur"
                    sizes="100vw"
                    draggable={false}
                    className="select-none object-contain"
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="flex items-center justify-between gap-4 text-white">
              <button type="button" aria-label="Previous photo" onClick={() => step(-1)} className={control}>
                <ChevronLeft className="h-6 w-6" />
              </button>
              <p aria-live="polite" className="text-center text-lg">
                {photo.caption}
              </p>
              <button type="button" aria-label="Next photo" onClick={() => step(1)} className={control}>
                <ChevronRight className="h-6 w-6" />
              </button>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
