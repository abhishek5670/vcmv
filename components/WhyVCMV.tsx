"use client";

import { useState } from "react";
import { BriefcaseBusiness, Compass, ShieldCheck, TrendingUp, type LucideIcon } from "lucide-react";
import { whyVCMV } from "@/content/site-content";
import { cn } from "@/lib/utils";

const icons: Record<string, LucideIcon> = {
  expertise: BriefcaseBusiness,
  integrity: ShieldCheck,
  "practical-thinking": Compass,
  "client-value": TrendingUp,
};

/** Four principles. Panels widen on desktop as they are chosen; on phones they are a plain list. */
export default function WhyVCMV() {
  const [active, setActive] = useState(0);

  return (
    <section id="expertise" className="bg-white">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-28 lg:px-12 lg:py-36">
        <h2 className="max-w-[20ch] text-[clamp(2.1rem,5vw,4rem)]">{whyVCMV.heading}</h2>

        <ul className="mt-10 divide-y divide-vcmv-charcoal/15 border-y border-vcmv-charcoal/15 lg:hidden">
          {whyVCMV.pillars.map((pillar) => (
            <li key={pillar.id} className="grid gap-2 py-6 sm:grid-cols-[14rem_1fr] sm:gap-8">
              <h3 className="text-2xl">{pillar.label}</h3>
              <p className="max-w-[52ch] text-vcmv-taupe">{pillar.copy}</p>
            </li>
          ))}
        </ul>

        <ul className="mt-16 hidden h-[26rem] gap-3 lg:flex">
          {whyVCMV.pillars.map((pillar, i) => {
            const open = i === active;
            const Icon = icons[pillar.id];
            return (
              <li
                key={pillar.id}
                className={cn(
                  "min-w-0 basis-0 transition-[flex-grow] duration-700 ease-(--ease-out-quint)",
                  open ? "grow-[2.6]" : "grow"
                )}
              >
                <button
                  type="button"
                  aria-expanded={open}
                  onClick={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  onMouseEnter={() => setActive(i)}
                  className={cn(
                    "relative flex h-full w-full cursor-pointer flex-col justify-between overflow-hidden rounded-[1.75rem] p-8 text-left transition-colors duration-500",
                    open ? "bg-vcmv-charcoal" : "bg-vcmv-cream/60"
                  )}
                >
                  <Icon
                    aria-hidden="true"
                    strokeWidth={1.4}
                    className={cn(
                      "h-11 w-11 transition-colors duration-500",
                      open ? "text-vcmv-gold" : "text-vcmv-taupe"
                    )}
                  />
                  <span className="block">
                  <span
                    className={cn(
                      "block font-wide text-[1.7rem] font-medium leading-tight tracking-[-0.02em] transition-colors duration-500",
                      open ? "text-vcmv-ivory" : "text-vcmv-charcoal"
                    )}
                  >
                    {pillar.label}
                  </span>
                  <span
                    className={cn(
                      "grid transition-[grid-template-rows,opacity] duration-500",
                      open ? "grid-rows-[1fr] opacity-100 delay-150" : "grid-rows-[0fr] opacity-0"
                    )}
                  >
                    <span className="overflow-hidden">
                      <span className="block w-[24rem] max-w-[36vw] pt-4 text-lg leading-relaxed text-vcmv-cream">
                        {pillar.copy}
                      </span>
                    </span>
                  </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
