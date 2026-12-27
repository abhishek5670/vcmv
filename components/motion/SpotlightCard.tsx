"use client";

import { cn } from "@/lib/utils";

/** Card with a soft light that follows the cursor, or passes across it mid-screen on touch. Adapted from React Bits "SpotlightCard". */
export default function SpotlightCard({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      data-touch
      onPointerMove={(e) => {
        const box = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty("--x", `${e.clientX - box.left}px`);
        e.currentTarget.style.setProperty("--y", `${e.clientY - box.top}px`);
      }}
      className={cn("group/spot relative overflow-hidden transition-[scale] duration-300 has-[a:active]:scale-[0.98]", className)}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover/spot:opacity-100 group-data-focus/spot:animate-spot-pass group-data-focus/spot:opacity-100"
        style={{
          background:
            "radial-gradient(circle 260px at var(--x, 50%) var(--y, 50%), color-mix(in srgb, var(--vcmv-gold) 26%, transparent), transparent)",
        }}
      />
      {children}
    </div>
  );
}
