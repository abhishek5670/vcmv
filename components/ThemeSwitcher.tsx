"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Check, Palette, X } from "lucide-react";
import { DEFAULT_THEME, THEME_KEY, themes } from "@/lib/themes";
import { cn } from "@/lib/utils";

const CHANGED = "vcmv-theme-changed";
const subscribe = (notify: () => void) => {
  window.addEventListener(CHANGED, notify);
  return () => window.removeEventListener(CHANGED, notify);
};
const current = () => document.documentElement.dataset.theme ?? DEFAULT_THEME;

function apply(id: string) {
  if (id === DEFAULT_THEME) delete document.documentElement.dataset.theme;
  else document.documentElement.dataset.theme = id;
  try {
    localStorage.setItem(THEME_KEY, id);
  } catch {
    // Private windows may refuse storage; the theme still changes for this visit
  }
  window.dispatchEvent(new Event(CHANGED));
}

/** Testing tool: a floating button that tries the site in another set of colours. */
export default function ThemeSwitcher() {
  const theme = useSyncExternalStore(subscribe, current, () => DEFAULT_THEME);
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  // The phone's own top bar follows the theme
  useEffect(() => {
    const colour = themes.find((t) => t.id === theme)?.swatch[0];
    if (colour) document.querySelector('meta[name="theme-color"]')?.setAttribute("content", colour);
  }, [theme]);

  return (
    <div
      className="fixed left-3 top-20 z-[70] flex flex-col-reverse items-start gap-2 md:bottom-24 md:left-5 md:top-auto md:flex-col"
      onKeyDown={(e) => {
        if (e.key !== "Escape" || !open) return;
        setOpen(false);
        toggle.current?.focus();
      }}
    >
      {open && (
        <div
          id="theme-list"
          role="group"
          aria-label="Site colours"
          data-lenis-prevent
          className="max-h-[calc(100dvh-12rem)] w-72 overflow-y-auto overscroll-contain rounded-3xl border border-vcmv-charcoal/10 bg-white p-2 text-vcmv-charcoal shadow-[0_18px_50px_rgb(0_0_0/0.28)] motion-safe:animate-fade-up"
        >
          {themes.map((t) => (
            <button
              key={t.id}
              type="button"
              aria-pressed={theme === t.id}
              onClick={() => apply(t.id)}
              className={cn(
                "flex min-h-12 w-full cursor-pointer items-center gap-3 rounded-2xl px-2.5 py-1.5 text-left transition-colors duration-200 hover:bg-vcmv-cream/60",
                theme === t.id && "bg-vcmv-cream"
              )}
            >
              <span aria-hidden="true" className="flex shrink-0 -space-x-2">
                {t.swatch.map((colour) => (
                  <span key={colour} className="h-6 w-6 rounded-full border-2 border-white" style={{ backgroundColor: colour }} />
                ))}
              </span>
              <span className="min-w-0 flex-1 leading-tight">
                <span className="block font-medium">{t.name}</span>
                <span className="block text-[0.8rem] text-vcmv-taupe">{t.note}</span>
              </span>
              {theme === t.id && <Check aria-hidden="true" className="h-4 w-4 shrink-0" strokeWidth={2.5} />}
            </button>
          ))}
        </div>
      )}
      <button
        ref={toggle}
        type="button"
        aria-expanded={open}
        aria-controls="theme-list"
        aria-label={open ? "Close colour choices" : "Try other colours"}
        onClick={() => setOpen((o) => !o)}
        className="grid h-12 w-12 cursor-pointer place-items-center rounded-full border-2 border-white bg-vcmv-gold text-vcmv-charcoal shadow-[0_8px_24px_rgb(0_0_0/0.3)] transition-[scale] duration-200 hover:scale-105 active:scale-95"
      >
        {open ? <X aria-hidden="true" className="h-5 w-5" /> : <Palette aria-hidden="true" className="h-5 w-5" />}
      </button>
    </div>
  );
}
