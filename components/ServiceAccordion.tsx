"use client";

import { useState } from "react";
import { Check, Plus } from "lucide-react";
import { cn } from "@/lib/utils";

export interface ServiceSection {
  title: string;
  items: string[];
}

function AccordionItem({
  id,
  section,
  isOpen,
  onToggle,
}: {
  id: string;
  section: ServiceSection;
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <li
      className={cn(
        "rounded-[1.5rem] transition-colors duration-500",
        isOpen ? "bg-white" : "bg-vcmv-cream/45 hover:bg-vcmv-cream/80"
      )}
    >
      <h3>
        <button
          type="button"
          aria-expanded={isOpen}
          aria-controls={id}
          onClick={onToggle}
          className="flex w-full cursor-pointer items-center justify-between gap-5 rounded-[1.5rem] px-5 py-5 text-left text-xl leading-tight sm:px-8 sm:py-7 sm:text-2xl"
        >
          {section.title}
          <span
            aria-hidden="true"
            className={cn(
              "grid h-10 w-10 shrink-0 place-items-center rounded-full transition-[transform,background-color] duration-500 ease-(--ease-out-quint)",
              isOpen ? "rotate-45 bg-vcmv-gold" : "bg-white"
            )}
          >
            <Plus className="h-5 w-5" />
          </span>
        </button>
      </h3>
      <div
        id={id}
        inert={!isOpen}
        data-shown={isOpen ? "" : undefined}
        className={cn(
          "grid transition-[grid-template-rows] duration-500 ease-(--ease-out-quint)",
          isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        )}
      >
        <div className="overflow-hidden">
          <ul className="grid gap-x-12 gap-y-4 px-5 pb-7 pt-1 sm:px-8 sm:pb-10 md:grid-cols-2">
            {section.items.map((item, i) => (
              <li key={item} style={{ "--draw-delay": `${120 + i * 50}ms` } as React.CSSProperties} className="flex gap-3 leading-relaxed text-vcmv-taupe">
                <Check aria-hidden="true" className="draw mt-1 h-4 w-4 shrink-0 text-vcmv-charcoal" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </li>
  );
}

export default function ServiceAccordion({ sections }: { sections: ServiceSection[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <ul className="space-y-3">
      {sections.map((section, i) => (
        <AccordionItem
          key={section.title}
          id={`section-${i}`}
          section={section}
          isOpen={open === i}
          onToggle={() => setOpen(open === i ? null : i)}
        />
      ))}
    </ul>
  );
}
