"use client";

import { cn } from "@/lib/utils";

/** Card with a soft light that follows the cursor. Adapted from React Bits "SpotlightCard". */
export default function SpotlightCard({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      onPointerMove={(e) => {
        const box = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty("--x", `${e.clientX - box.left}px`);
        e.currentTarget.style.setProperty("--y", `${e.clientY - box.top}px`);
      }}
      className={cn("group/spot relative overflow-hidden", className)}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover/spot:opacity-100"
        style={{
          background:
            "radial-gradient(circle 260px at var(--x, 50%) var(--y, 50%), color-mix(in srgb, var(--vcmv-gold) 26%, transparent), transparent)",
        }}
      />
      {children}
    </div>
  );
}
