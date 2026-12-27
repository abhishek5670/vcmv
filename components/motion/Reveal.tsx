"use client";

import { useRef } from "react";
import { motion, useReducedMotion } from "motion/react";

/** Fades content up once as it enters the screen. Icons inside with the `draw` class sketch themselves in. */
export default function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  return (
    <motion.div
      ref={ref}
      onViewportEnter={() => ref.current?.setAttribute("data-shown", "")}
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      // Starts just below the screen, so a quick flick on a phone does not land on empty space
      viewport={{ once: true, margin: "0px 0px 120px 0px" }}
      // The start must match the server's HTML, so reduced motion only takes the time away
      transition={reduce ? { duration: 0 } : { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
