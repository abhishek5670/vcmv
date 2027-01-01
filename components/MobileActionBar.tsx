"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { IconBrandWhatsapp } from "@tabler/icons-react";
import RingingPhone from "@/components/motion/RingingPhone";
import { PHONE_HREF, WHATSAPP_HREF } from "@/lib/contact";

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
    "flex h-13 items-center justify-center rounded-full font-medium no-underline transition-[background-color,scale] duration-200 active:scale-95";

  return (
    <>
      {/* Reserves space so the bar never covers the end of the footer */}
      <div aria-hidden="true" className="h-20 bg-vcmv-ink md:hidden" />

      <AnimatePresence>
        {show && (
          <motion.nav
            aria-label="Quick contact"
            data-place="bottom bar"
            initial={reduce ? { opacity: 0 } : { y: "110%" }}
            animate={reduce ? { opacity: 1 } : { y: 0 }}
            exit={reduce ? { opacity: 0 } : { y: "110%" }}
            transition={reduce ? { duration: 0.15 } : { type: "spring", stiffness: 260, damping: 26 }}
            className="fixed inset-x-0 bottom-0 z-[80] grid grid-cols-[1.35fr_auto_1fr] gap-2 border-t border-white/12 bg-vcmv-ink/95 px-3 pb-[max(0.625rem,env(safe-area-inset-bottom))] pt-2.5 backdrop-blur-md md:hidden"
          >
            <a href={PHONE_HREF} className={`${btn} gap-2.5 accent-fill pl-1.5 pr-4 text-vcmv-ink`}>
              <RingingPhone className="h-10 w-10 bg-vcmv-ink text-vcmv-accent" />
              Call now
            </a>
            <a
              href={WHATSAPP_HREF}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat on WhatsApp"
              className={`${btn} w-13 border border-white/30 text-vcmv-ivory`}
            >
              <IconBrandWhatsapp className="h-6 w-6" stroke={1.75} aria-hidden="true" />
            </a>
            <Link href="/contact" className={`${btn} bg-vcmv-gold px-3 text-vcmv-charcoal`}>
              Enquire
            </Link>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}
