"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import CTAButton from "@/components/ui/cta-button";
import Photo from "@/components/ui/photo";
import Reveal from "@/components/motion/Reveal";
import { galleryPhotos } from "@/content/gallery-content";

const control =
  "grid h-12 w-12 cursor-pointer place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/25";

/** Photo grid with a full-screen viewer. Grid idea from React Bits "Masonry". */
export default function GalleryGrid() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const swipeStart = useRef<number | null>(null);
  const [index, setIndex] = useState<number | null>(null);
  const isOpen = index !== null;
  const photo = isOpen ? galleryPhotos[index] : null;

  const step = (by: number) =>
    setIndex((i) => (i === null ? i : (i + by + galleryPhotos.length) % galleryPhotos.length));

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
                onClick={() => setIndex(i)}
                className="group/photo relative block h-full w-full cursor-zoom-in overflow-hidden rounded-2xl bg-vcmv-cream md:rounded-[1.5rem]"
              >
                <Photo
                  src={item.src}
                  alt={item.alt}
                  preload={i === 0}
                  sizes={
                    /col-span-(7|8)/.test(item.layout)
                      ? "(max-width: 767px) 100vw, 66vw"
                      : "(max-width: 767px) 60vw, 40vw"
                  }
                  className="object-cover transition-transform duration-1000 ease-(--ease-out-quint) group-hover/photo:scale-[1.04]"
                  style={{ objectPosition: item.focus }}
                />
                <span className="absolute bottom-2 left-2 max-w-[calc(100%-1rem)] rounded-full bg-vcmv-charcoal px-3 py-1.5 text-left text-sm leading-tight text-vcmv-ivory md:bottom-4 md:left-4 md:px-4 md:py-2 md:text-base">
                  {item.caption}
                </span>
              </button>
            </Reveal>
          </li>
        ))}
        <li className="col-span-2 md:col-span-5">
          <div className="flex h-full flex-col justify-between gap-8 rounded-2xl bg-vcmv-gold p-6 md:rounded-[1.5rem] md:p-8">
            <h2 className="max-w-[14ch] text-[clamp(1.7rem,2.8vw,2.5rem)]">Come and meet us in person.</h2>
            <CTAButton href="/contact" variant="dark" className="self-start">
              Find our office
            </CTAButton>
          </div>
        </li>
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

            <div
              className="relative min-h-0 flex-1 touch-pan-y"
              onClick={(e) => e.target === e.currentTarget && dialogRef.current?.close()}
              onPointerDown={(e) => {
                swipeStart.current = e.clientX;
              }}
              onPointerUp={(e) => {
                const moved = e.clientX - (swipeStart.current ?? e.clientX);
                swipeStart.current = null;
                if (Math.abs(moved) > 50) step(moved < 0 ? 1 : -1);
              }}
            >
              <Image
                key={photo.id}
                src={photo.src}
                alt={photo.alt}
                fill
                placeholder="blur"
                sizes="100vw"
                draggable={false}
                className="animate-fade-up select-none object-contain"
              />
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
