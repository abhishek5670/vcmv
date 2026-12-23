"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { whyVCMV } from "@/content/site-content";

export default function WhyVCMV() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section
      id="expertise"
      ref={ref}
      className="relative overflow-hidden"
      style={{ backgroundColor: "var(--vcmv-ivory)" }}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16 py-16 md:py-20 lg:py-28">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-6 text-center md:mb-10 lg:mb-14"
        >
          <div className="flex items-center justify-center gap-3 mb-6">
            <span className="inline-block h-px w-8" style={{ backgroundColor: "var(--vcmv-gold)" }} />
            <span
              className="text-xs tracking-[0.22em] uppercase"
              style={{ color: "var(--vcmv-gold)", fontFamily: "var(--font-inter)", fontWeight: 500 }}
            >
              Why V C M V
            </span>
            <span className="inline-block h-px w-8" style={{ backgroundColor: "var(--vcmv-gold)" }} />
          </div>
          <h2
            className="mx-auto"
            style={{
              fontFamily: "var(--font-cormorant)",
              fontSize: "clamp(1.9rem, 3.5vw, 3.2rem)",
              fontWeight: 600,
              color: "var(--vcmv-charcoal)",
              lineHeight: 1.18,
              letterSpacing: "-0.01em",
              maxWidth: "640px",
            }}
          >
            {whyVCMV.heading.split("\n").map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h2>
        </motion.div>

        {/* Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-0">
          {whyVCMV.pillars.map((pillar, i) => (
            <motion.div
              key={pillar.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.65, delay: i * 0.1, ease: "easeOut" }}
              className="group relative border-t py-7 first:border-t-0 last:pb-0 md:border-t-0 md:px-8 md:py-8 md:even:border-l lg:border-l lg:px-10 lg:py-10 lg:first:border-l-0"
              style={{ borderColor: "color-mix(in srgb, var(--vcmv-gold) 18%, transparent)" }}
            >
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 hidden h-[3px] bg-[var(--vcmv-gold)] opacity-0 transition-opacity duration-300 group-hover:opacity-100 md:block"
              />
              {/* Large serif number */}
              <span
                className="block mb-3 select-none md:mb-5"
                style={{
                  fontFamily: "var(--font-cormorant)",
                  fontSize: "4rem",
                  fontWeight: 600,
                  color: "color-mix(in srgb, var(--vcmv-gold) 18%, transparent)",
                  lineHeight: 1,
                  transition: "color 0.3s ease",
                }}
              >
                {String(i + 1).padStart(2, "0")}
              </span>

              {/* Title */}
              <h3
                className="mb-4"
                style={{
                  fontFamily: "var(--font-cormorant)",
                  fontSize: "1.55rem",
                  fontWeight: 600,
                  color: "var(--vcmv-charcoal)",
                  lineHeight: 1.2,
                }}
              >
                {pillar.label}
              </h3>

              {/* Gold rule */}
              <div
                className="mb-5 h-px w-8"
                style={{ backgroundColor: "var(--vcmv-gold)", opacity: 0.6 }}
              />

              {/* Copy */}
              <p
                style={{
                  fontFamily: "var(--font-inter)",
                  fontSize: "0.875rem",
                  color: "var(--vcmv-taupe)",
                  lineHeight: 1.75,
                  fontWeight: 300,
                }}
              >
                {pillar.copy}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
