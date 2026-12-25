"use client";

import { useId, useRef, useState } from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

/** Partner details in tabs, so a profile fits on one screen. Panels share a cell, so nothing jumps. */
export default function ProfileTabs({ tabs }: { tabs: { label: string; content: React.ReactNode }[] }) {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const id = useId();

  const onKeyDown = (e: React.KeyboardEvent) => {
    const by = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!by) return;
    e.preventDefault();
    const next = (active + by + tabs.length) % tabs.length;
    setActive(next);
    refs.current[next]?.focus();
  };

  return (
    <div>
      <div
        role="tablist"
        aria-label="Partner details"
        onKeyDown={onKeyDown}
        className="flex w-full rounded-full bg-white/10 p-1 sm:w-fit"
      >
        {tabs.map((tab, i) => (
          <button
            key={tab.label}
            ref={(el) => {
              refs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`${id}-tab-${i}`}
            aria-selected={i === active}
            aria-controls={`${id}-panel-${i}`}
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
            className={cn(
              "relative min-h-11 flex-1 cursor-pointer rounded-full px-3 text-[0.95rem] font-medium transition-colors duration-300 sm:flex-none sm:px-5 sm:text-base",
              i === active ? "text-vcmv-charcoal" : "text-vcmv-cream hover:text-white"
            )}
          >
            {i === active && (
              <motion.span
                layoutId={`${id}-pill`}
                transition={{ type: "spring", stiffness: 380, damping: 36 }}
                className="absolute inset-0 rounded-full bg-vcmv-sand"
              />
            )}
            <span className="relative">{tab.label}</span>
          </button>
        ))}
      </div>

      <div className="mt-6 grid">
        {tabs.map((tab, i) => (
          <div
            key={tab.label}
            role="tabpanel"
            id={`${id}-panel-${i}`}
            aria-labelledby={`${id}-tab-${i}`}
            inert={i !== active}
            className={cn(
              "col-start-1 row-start-1 transition-[opacity,translate] ease-(--ease-out-quint)",
              i === active ? "opacity-100 delay-100 duration-500" : "translate-y-2 opacity-0 duration-150"
            )}
          >
            {tab.content}
          </div>
        ))}
      </div>
    </div>
  );
}
