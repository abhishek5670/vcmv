"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";

/** Thin reading-progress bar + back-to-top button, shown on every page. */
export default function ScrollProgress() {
  const reduce = useReducedMotion();
  // Sit above the mobile contact bar, which is hidden on /contact
  const aboveBar = usePathname() !== "/contact";
  const { scrollYProgress, scrollY } = useScroll();
  const smooth = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 30,
    restDelta: 0.001,
  });
  const [showTop, setShowTop] = useState(false);

  useEffect(
    () => scrollY.on("change", (y) => setShowTop(y > 800)),
    [scrollY]
  );

  return (
    <>
      <motion.div
        aria-hidden="true"
        className="fixed inset-x-0 top-0 z-[100] h-[2px] origin-left pointer-events-none"
        style={{
          scaleX: reduce ? scrollYProgress : smooth,
          backgroundColor: "var(--vcmv-gold)",
        }}
      />

      <AnimatePresence>
        {showTop && (
          <motion.button
            type="button"
            aria-label="Back to top"
            onClick={() =>
              window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" })
            }
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.25 }}
            className={`fixed ${aboveBar ? "bottom-[5.75rem]" : "bottom-6"} right-4 md:bottom-6 md:right-6 z-[90] grid h-11 w-11 place-items-center rounded-full shadow-lg transition-colors duration-200 hover:bg-[var(--vcmv-gold)] hover:text-[var(--vcmv-charcoal)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--vcmv-gold)]`}
            style={{
              backgroundColor: "var(--vcmv-charcoal)",
              color: "var(--vcmv-ivory)",
            }}
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M12 19V5M5 12l7-7 7 7" />
            </svg>
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}
