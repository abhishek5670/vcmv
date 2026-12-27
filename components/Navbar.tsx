"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  IconBrandWhatsapp,
  IconMail,
  IconPhone,
  IconX,
} from "@tabler/icons-react";
import { cn } from "@/lib/utils";
import {
  Navbar,
  NavBody,
  NavItems,
  MobileNav,
  MobileNavHeader,
  MobileNavToggle,
  NavbarButton,
  isActivePath,
  useNavbar,
} from "@/components/ui/resizable-navbar";
import BrandLogo from "@/components/BrandLogo";
import RingingPhone from "@/components/motion/RingingPhone";
import { PHONE_DISPLAY, PHONE_HREF, WHATSAPP_HREF } from "@/lib/contact";
import { navItems } from "@/content/site-content";

const EMAIL = "monish@vcmv.in";

/** Desktop bar: ivory letters over the hero, green ones once the bar turns pale on scroll. */
function NavbarBrandLogo({ className }: { className?: string }) {
  return <BrandLogo onLight={useNavbar().visible} className={className} />;
}

/**
 * Full-screen mobile menu. Rendered in a portal because the navbar wrapper
 * is transformed (framer-motion), which would trap `position: fixed`.
 */
function MobileMenu({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  // true on the client, false during SSR — portal needs document.body
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );

  // Lock page scroll, close on Escape, keep Tab focus inside, hand focus back on close.
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const prevOverflow = root.style.overflow;
    root.style.overflow = "hidden";
    const opener = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key !== "Tab" || !panelRef.current) return;
      const items = panelRef.current.querySelectorAll<HTMLElement>("a, button");
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      root.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKey);
      opener?.focus({ preventScroll: true });
    };
  }, [open, onClose]);

  if (!mounted) return null;

  const linkMotion = (i: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 14 },
          animate: { opacity: 1, y: 0 },
          transition: { delay: 0.06 + i * 0.045, duration: 0.4, ease: [0.22, 1, 0.36, 1] as const },
        };

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          ref={panelRef}
          id="mobile-menu"
          data-lenis-prevent
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          initial={reduce ? { opacity: 0 } : { opacity: 0, clipPath: "inset(0 0 100% 0)" }}
          animate={reduce ? { opacity: 1 } : { opacity: 1, clipPath: "inset(0 0 0% 0)" }}
          exit={reduce ? { opacity: 0 } : { opacity: 0, clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: reduce ? 0.15 : 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[120] flex flex-col overflow-y-auto lg:hidden"
          style={{
            backgroundColor: "var(--vcmv-charcoal)",
            color: "var(--vcmv-ivory)",
            paddingTop: "env(safe-area-inset-top)",
            paddingBottom: "env(safe-area-inset-bottom)",
          }}
        >
          {/* Top bar — mirrors the closed navbar so the logo doesn't jump */}
          <div className="flex items-center justify-between px-5 py-2.5 sm:px-8">
            <Link href="/" onClick={onClose} aria-label="V C M V & Associates LLP — home">
              <BrandLogo className="-ml-1 h-10 min-[375px]:h-11 min-[390px]:h-12" />
            </Link>
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label="Close menu"
              className="-mr-2 grid h-11 w-11 place-items-center rounded-full transition-colors hover:bg-white/10"
            >
              <IconX className="h-6 w-6" stroke={1.5} />
            </button>
          </div>

          {/* Primary links */}
          <nav aria-label="Main" className="flex-1 px-5 pt-6 sm:px-8">
            <ul className="flex flex-col">
              {[{ name: "Home", link: "/" }, ...navItems].map((item, i) => {
                const active =
                  item.link === "/" ? pathname === "/" : isActivePath(pathname, item.link);
                return (
                  <motion.li
                    key={item.link}
                    {...linkMotion(i)}
                    className="border-b"
                    style={{ borderColor: "color-mix(in srgb, var(--vcmv-ivory) 10%, transparent)" }}
                  >
                    <Link
                      href={item.link}
                      onClick={onClose}
                      aria-current={active ? "page" : undefined}
                      className="group flex items-center justify-between py-4"
                    >
                      <span
                        className="transition-colors duration-200 group-hover:text-[var(--vcmv-gold)]"
                        style={{
                          fontFamily: "var(--font-heading)",
                          fontSize: "clamp(1.64rem, 7.38vw, 2.132rem)",
                          lineHeight: 1.05,
                          fontWeight: active ? 600 : 400,
                          color: active ? "var(--vcmv-ivory)" : "color-mix(in srgb, var(--vcmv-ivory) 78%, transparent)",
                        }}
                      >
                        {item.name}
                      </span>
                      {active && (
                        <span
                          aria-hidden="true"
                          className="h-2 w-2 rounded-full"
                          style={{ backgroundColor: "var(--vcmv-gold)" }}
                        />
                      )}
                    </Link>
                  </motion.li>
                );
              })}
            </ul>
          </nav>

          {/* Contact — how most people on a phone actually reach a CA firm */}
          <motion.div
            {...linkMotion(navItems.length + 1)}
            className="px-5 pt-8 pb-8 sm:px-8"
          >
            <NavbarButton
              href="/contact"
              onClick={onClose}
              variant="contact"
              className="block w-full py-4 text-base font-medium"
              // global `a { color: inherit }` would otherwise turn this ivory
              style={{ color: "var(--vcmv-charcoal)" }}
            >
              Talk to a partner
            </NavbarButton>

            <div className="mt-3 grid grid-cols-3 gap-2">
              {[
                { label: "Call", href: PHONE_HREF, Icon: IconPhone },
                { label: "WhatsApp", href: WHATSAPP_HREF, Icon: IconBrandWhatsapp, external: true },
                { label: "Email", href: `mailto:${EMAIL}`, Icon: IconMail },
              ].map(({ label, href, Icon, external }) => (
                <a
                  key={label}
                  href={href}
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="flex flex-col items-center justify-center gap-1.5 rounded-2xl py-3.5 text-xs transition-colors hover:bg-white/10"
                  style={{
                    border: "1px solid color-mix(in srgb, var(--vcmv-ivory) 14%, transparent)",
                    fontFamily: "var(--font-body)",
                    color: "var(--vcmv-cream)",
                  }}
                >
                  <Icon className="h-5 w-5" stroke={1.5} aria-hidden="true" />
                  {label}
                </a>
              ))}
            </div>

            <p
              className="mt-6 text-sm"
              style={{ color: "color-mix(in srgb, var(--vcmv-ivory) 55%, transparent)", lineHeight: 1.6 }}
            >
              Nungambakkam, Chennai
              <br />
              Monday to Friday, 9:30 am – 6:30 pm
              <br />
              <a href={PHONE_HREF} className="underline-offset-4 hover:underline">
                {PHONE_DISPLAY}
              </a>
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}

export default function VCMVNavbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  // Phones get the call bar at the foot of the screen after scrolling, except on the contact page
  const hasCallBar = usePathname() !== "/contact";
  const closeMenu = useCallback(() => setIsMobileMenuOpen(false), []);

  return (
    <>
      <Navbar>
        {/* Desktop */}
        <NavBody>
          <Link
            href="/"
            className="relative z-20 flex items-center px-2 py-1 no-underline"
            style={{ textDecoration: "none" }}
          >
            <NavbarBrandLogo className="h-12" />
          </Link>

          <NavItems items={navItems} className="pl-28" />

          <div className="flex items-center gap-3 relative z-30">
            <NavbarButton variant="contact" href="/contact">
              Let&apos;s talk
            </NavbarButton>
          </div>
        </NavBody>

        {/* Mobile bar */}
        <MobileNav>
          <MobileNavHeader>
            <Link href="/" className="relative z-20 flex items-center">
              <BrandLogo className="-ml-1 h-10 min-[375px]:h-11 min-[390px]:h-12" />
            </Link>
            <div className="relative z-30 flex items-center gap-1.5">
              <a href={PHONE_HREF} aria-label="Call V C M V" className={cn(
                  "overflow-visible rounded-full transition-[opacity,scale,visibility] duration-300 max-[339px]:hidden",
                  hasCallBar && "max-md:group-[.is-scrolled]:invisible max-md:group-[.is-scrolled]:scale-50 max-md:group-[.is-scrolled]:opacity-0"
                )}
              >
                <RingingPhone className="h-11 w-11" />
              </a>
              <MobileNavToggle
                isOpen={isMobileMenuOpen}
                onClick={() => setIsMobileMenuOpen((o) => !o)}
              />
            </div>
          </MobileNavHeader>
        </MobileNav>
      </Navbar>

      <MobileMenu open={isMobileMenuOpen} onClose={closeMenu} />
    </>
  );
}
