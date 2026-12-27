"use client";

import { useEffect } from "react";

/**
 * Phones and tablets have no cursor, so hover effects never run there. This marks whichever
 * `data-touch` element is crossing the middle of the screen with `data-focus`, and the same
 * effects play from that as the visitor scrolls. Does nothing where a mouse is available.
 */
export default function TouchFocus() {
  useEffect(() => {
    const touch = matchMedia("(hover: none)").matches;
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!touch || calm) return;

    const line = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.target.toggleAttribute("data-focus", e.isIntersecting)),
      { rootMargin: "-42% 0px -52% 0px" }
    );
    // Observing an element twice has no effect, so new content can simply be scanned again
    const scan = () => document.querySelectorAll("[data-touch]").forEach((el) => line.observe(el));
    let queued = 0;
    const changes = new MutationObserver(() => {
      cancelAnimationFrame(queued);
      queued = requestAnimationFrame(scan);
    });
    scan();
    changes.observe(document.body, { childList: true, subtree: true });
    return () => {
      cancelAnimationFrame(queued);
      changes.disconnect();
      line.disconnect();
    };
  }, []);

  return null;
}
