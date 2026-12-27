"use client";

import { useRef } from "react";
import { useInView } from "motion/react";
import RevealWords from "@/components/motion/RevealWords";

/** Section heading whose words rise into place once it scrolls into view, like the page titles do on load. */
export default function HeadingWords({ text, delay = 0, mark }: { text: string; delay?: number; mark?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -60px 0px" });
  return (
    <span ref={ref} data-waiting={!inView || undefined} className="words block">
      <RevealWords text={text} delay={delay} mark={mark} />
    </span>
  );
}
