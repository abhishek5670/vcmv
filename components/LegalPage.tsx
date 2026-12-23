"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import PageHero from "@/components/PageHero";

export interface LegalSection {
  title: string;
  content: string;
}

interface LegalPageProps {
  heading: string;
  description: string;
  updated: string;
  sections: LegalSection[];
}

export default function LegalPage({
  heading,
  description,
  updated,
  sections,
}: LegalPageProps) {
  return (
    <>
      <PageHero
        eyebrow="LEGAL"
        heading={heading}
        description={description}
      />

      <section
        className="relative"
        style={{ backgroundColor: "var(--vcmv-ivory)" }}
      >
        <div
          className="absolute top-0 left-0 right-0 h-px"
          style={{
            backgroundColor:
              "color-mix(in srgb, var(--vcmv-gold) 20%, transparent)",
          }}
        />
        <div className="max-w-3xl mx-auto px-6 md:px-12 py-12 md:py-16 lg:py-20">
          <p
            className="mb-10 text-sm"
            style={{
              fontFamily: "var(--font-inter)",
              color: "var(--vcmv-taupe)",
              fontWeight: 300,
            }}
          >
            Last updated: {updated}
          </p>

          <div className="space-y-10 md:space-y-12">
            {sections.map((section, i) => (
              <SectionBlock key={section.title} section={section} index={i} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function SectionBlock({
  section,
  index,
}: {
  section: LegalSection;
  index: number;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.05 }}
    >
      <div className="flex items-center gap-3 mb-4">
        <span
          className="inline-block h-px w-6 flex-shrink-0"
          style={{ backgroundColor: "var(--vcmv-gold)" }}
        />
        <h2
          style={{
            fontFamily: "var(--font-cormorant)",
            fontSize: "1.4rem",
            fontWeight: 600,
            color: "var(--vcmv-charcoal)",
          }}
        >
          {section.title}
        </h2>
      </div>
      <p
        style={{
          fontFamily: "var(--font-inter)",
          fontSize: "0.9rem",
          color: "var(--vcmv-taupe)",
          fontWeight: 300,
          lineHeight: 1.85,
          whiteSpace: "pre-line",
        }}
      >
        {section.content}
      </p>
    </motion.div>
  );
}
