"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { IconBrandWhatsapp, IconPhone } from "@tabler/icons-react";

const PHONE_HREF = "tel:+919962869428";
const WHATSAPP_HREF = "https://wa.me/919962869428";

/**
 * Phone-only contact bar. People looking for a CA firm on mobile mostly call
 * or message — this keeps both one tap away once they're past the hero.
 */
export default function MobileActionBar() {
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 560);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // The contact page already is the enquiry flow.
  if (pathname === "/contact") return null;

  const btn =
    "flex h-12 items-center justify-center gap-1.5 rounded-full text-[13px] min-[380px]:text-sm font-medium transition-colors";

  return (
    <>
      {/* Reserves space so the bar never covers the end of the footer */}
      <div aria-hidden="true" className="h-20 md:hidden" style={{ backgroundColor: "var(--vcmv-charcoal)" }} />

      <AnimatePresence>
        {show && (
          <motion.nav
            aria-label="Quick contact"
            initial={reduce ? { opacity: 0 } : { y: "100%" }}
            animate={reduce ? { opacity: 1 } : { y: 0 }}
            exit={reduce ? { opacity: 0 } : { y: "100%" }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-0 bottom-0 z-[80] grid grid-cols-[1fr_1fr_1.3fr] gap-2 px-3 pt-3 md:hidden"
            style={{
              paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))",
              backgroundColor: "color-mix(in srgb, var(--vcmv-charcoal) 94%, transparent)",
              backdropFilter: "blur(12px)",
              WebkitBackdropFilter: "blur(12px)",
              borderTop: "1px solid color-mix(in srgb, var(--vcmv-ivory) 12%, transparent)",
            }}
          >
            <a
              href={PHONE_HREF}
              className={`${btn} hover:bg-white/10`}
              style={{
                color: "var(--vcmv-ivory)",
                border: "1px solid color-mix(in srgb, var(--vcmv-ivory) 22%, transparent)",
              }}
            >
              <IconPhone className="h-[18px] w-[18px]" stroke={1.75} aria-hidden="true" />
              Call
            </a>
            <a
              href={WHATSAPP_HREF}
              target="_blank"
              rel="noopener noreferrer"
              className={`${btn} hover:bg-white/10`}
              style={{
                color: "var(--vcmv-ivory)",
                border: "1px solid color-mix(in srgb, var(--vcmv-ivory) 22%, transparent)",
              }}
            >
              <IconBrandWhatsapp className="h-[18px] w-[18px]" stroke={1.75} aria-hidden="true" />
              WhatsApp
            </a>
            <Link
              href="/contact"
              className={btn}
              style={{ backgroundColor: "var(--vcmv-gold)", color: "var(--vcmv-charcoal)" }}
            >
              Send an enquiry
            </Link>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}
