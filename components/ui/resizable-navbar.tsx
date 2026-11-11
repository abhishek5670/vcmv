"use client";
import { cn } from "@/lib/utils";
import { IconMenu2, IconX } from "@tabler/icons-react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useMotionValueEvent,
} from "motion/react";

import React, { useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";

/** "/services/gst" counts as inside "/services". */
export function isActivePath(pathname: string | null, link: string) {
  if (!pathname) return false;
  return pathname === link || pathname.startsWith(`${link}/`);
}

interface NavbarProps {
  children: React.ReactNode;
  className?: string;
}

interface NavBodyProps {
  children: React.ReactNode;
  className?: string;
  visible?: boolean;
}

interface NavItemsProps {
  items: {
    name: string;
    link: string;
  }[];
  className?: string;
  onItemClick?: () => void;
}

interface MobileNavProps {
  children: React.ReactNode;
  className?: string;
  visible?: boolean;
}

interface MobileNavHeaderProps {
  children: React.ReactNode;
  className?: string;
}

interface MobileNavMenuProps {
  children: React.ReactNode;
  className?: string;
  isOpen: boolean;
  onClose: () => void;
}

import { GlassFilter } from "./liquid-glass";

interface NavbarContextType {
  visible: boolean;
}

export const NavbarContext = React.createContext<NavbarContextType>({ visible: false });

export const useNavbar = () => React.useContext(NavbarContext);

export const Navbar = ({ children, className }: NavbarProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const [visible, setVisible] = useState<boolean>(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    if (latest > 100) {
      setVisible(true);
    } else {
      setVisible(false);
    }
  });

  return (
    <NavbarContext.Provider value={{ visible }}>
      <GlassFilter />
      <motion.div
        ref={ref}
        className={cn("fixed inset-x-0 top-0 z-40 w-full group", visible ? "is-scrolled" : "is-top", className)}
      >
        {children}
      </motion.div>
    </NavbarContext.Provider>
  );
};

import { GlassEffect } from "./liquid-glass";

export const NavBody = ({ children, className, visible: propVisible }: NavBodyProps) => {
  const { visible: contextVisible } = useNavbar();
  const visible = propVisible ?? contextVisible;
  const pathname = usePathname();
  const isHome = pathname === "/";

  return (
    <motion.div
      animate={{
        width: "60%",
        y: 12,
      }}
      transition={{
        type: "spring",
        stiffness: 200,
        damping: 50,
      }}
      style={{
        minWidth: "800px",
      }}
      className={cn(
        "relative z-[60] mx-auto hidden flex-row items-center justify-between self-start lg:flex",
        className,
      )}
    >
      <GlassEffect
        disabled={isHome && !visible}
        tint={visible}
        className="w-full transition-all duration-500 rounded-full"
        style={{
          backgroundColor: visible
            ? "color-mix(in srgb, var(--vcmv-ivory) 80%, transparent)"
            : isHome
              ? "transparent"
              : "color-mix(in srgb, var(--vcmv-charcoal) 90%, transparent)",
          transitionProperty: "background-color",
          transitionDuration: "300ms",
          transitionTimingFunction: "ease",
        }}
      >
        <div className="w-full flex flex-row items-center justify-between px-6 py-3 relative">
          {children}
        </div>
      </GlassEffect>
    </motion.div>
  );
};

export const NavItems = ({ items, className, onItemClick, visible: propVisible }: NavItemsProps & { visible?: boolean }) => {
  const [hovered, setHovered] = useState<number | null>(null);
  const pathname = usePathname();
  const { visible: contextVisible } = useNavbar();
  const visible = propVisible ?? contextVisible;

  return (
    <motion.div
      onMouseLeave={() => setHovered(null)}
      className={cn(
        "absolute inset-0 hidden flex-1 flex-row items-center justify-center space-x-1 text-sm font-medium lg:flex",
        className,
      )}
    >
      {items.map((item, idx) => {
        const active = isActivePath(pathname, item.link);
        return (
          <Link
            onMouseEnter={() => setHovered(idx)}
            onClick={onItemClick}
            aria-current={active ? "page" : undefined}
            className="relative px-4 py-2 text-sm tracking-wide transition-colors duration-200"
            style={{
              color: visible
                ? active
                  ? "var(--vcmv-charcoal)"
                  : "var(--vcmv-taupe)"
                : "#ffffff",
              fontWeight: active ? 500 : 400,
            }}
            key={`link-${idx}`}
            href={item.link}
          >
            {hovered === idx && (
              <motion.div
                layoutId="hovered"
                className="absolute inset-0 h-full w-full rounded-full"
                style={{ backgroundColor: "color-mix(in srgb, var(--vcmv-gold) 12%, transparent)" }}
              />
            )}
            <span className="relative z-20">{item.name}</span>
            {active && (
              <span
                aria-hidden="true"
                className="absolute left-1/2 bottom-0.5 h-1 w-1 -translate-x-1/2 rounded-full"
                style={{ backgroundColor: "var(--vcmv-gold)" }}
              />
            )}
          </Link>
        );
      })}
    </motion.div>
  );
};

export const MobileNav = ({ children, className, visible: propVisible }: MobileNavProps) => {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const { visible: contextVisible } = useNavbar();
  const visible = propVisible ?? contextVisible;

  // Separate header/content from MobileNavMenu so MobileNavMenu is not trapped inside GlassEffect's overflow-hidden
  const headerChildren: React.ReactNode[] = [];
  const menuChildren: React.ReactNode[] = [];

  React.Children.forEach(children, (child) => {
    if (
      React.isValidElement(child) &&
      (child.type === MobileNavMenu || (child.props as { isOpen?: boolean })?.isOpen !== undefined)
    ) {
      menuChildren.push(child);
    } else {
      headerChildren.push(child);
    }
  });

  return (
    <motion.div
      animate={{
        width: "92%",
        paddingRight: "16px",
        paddingLeft: "16px",
        y: 12,
      }}
      transition={{
        type: "spring",
        stiffness: 200,
        damping: 50,
      }}
      className={cn(
        "relative z-50 mx-auto flex w-full flex-col items-center justify-between px-0 lg:hidden py-3",
        className,
      )}
    >
      <GlassEffect
        disabled={isHome && !visible}
        tint={visible}
        className="w-full transition-all duration-500 rounded-2xl"
        style={{
          backgroundColor: visible
            ? "color-mix(in srgb, var(--vcmv-ivory) 80%, transparent)"
            : isHome
              ? "transparent"
              : "color-mix(in srgb, var(--vcmv-charcoal) 90%, transparent)",
          transitionProperty: "background-color",
          transitionDuration: "300ms",
          transitionTimingFunction: "ease",
        }}
      >
        <div className="w-full flex-col items-center justify-between px-4 py-3 relative">
          {headerChildren}
        </div>
      </GlassEffect>

      {menuChildren}
    </motion.div>
  );
};


export const MobileNavHeader = ({
  children,
  className,
}: MobileNavHeaderProps) => {
  return (
    <div
      className={cn(
        "flex w-full flex-row items-center justify-between",
        className,
      )}
    >
      {children}
    </div>
  );
};

export const MobileNavMenu = ({
  children,
  className,
  isOpen,
  onClose,
}: MobileNavMenuProps) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-40 backdrop-blur-xs lg:hidden"
            aria-hidden="true"
          />
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className={cn(
              "absolute inset-x-0 top-16 z-50 flex w-full flex-col items-start justify-start gap-4 rounded-xl px-6 py-8",
              className,
            )}
            style={{
              backgroundColor: "var(--vcmv-ivory)",
              boxShadow: "0 16px 48px color-mix(in srgb, var(--vcmv-charcoal) 12%, transparent)",
              border: "1px solid color-mix(in srgb, var(--vcmv-gold) 20%, transparent)",
            }}
          >
            {children}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export const MobileNavToggle = ({
  isOpen,
  onClick,
}: {
  isOpen: boolean;
  onClick: () => void;
}) => {
  const { visible } = useNavbar();

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
      aria-expanded={isOpen}
      className="h-11 w-11 -mr-2 rounded-full cursor-pointer flex items-center justify-center transition-colors duration-300 select-none bg-transparent border-none focus-visible:outline-2 focus-visible:outline-[var(--vcmv-gold)]"
    >
      {isOpen ? (
        <IconX
          className={cn(
            "w-6 h-6 transition-colors duration-300",
            visible ? "text-[var(--vcmv-charcoal)]" : "text-white group-[.is-scrolled]:text-[var(--vcmv-charcoal)]"
          )}
        />
      ) : (
        <IconMenu2
          className={cn(
            "w-6 h-6 transition-colors duration-300",
            visible ? "text-[var(--vcmv-charcoal)]" : "text-white group-[.is-scrolled]:text-[var(--vcmv-charcoal)]"
          )}
        />
      )}
    </button>
  );
};

export const NavbarButton = ({
  href,
  as: Tag = Link,
  children,
  className,
  variant = "primary",
  ...props
}: {
  href?: string;
  as?: React.ElementType;
  children: React.ReactNode;
  className?: string;
  variant?: "primary" | "secondary" | "dark" | "gradient";
} & (
    | React.ComponentPropsWithoutRef<"a">
    | React.ComponentPropsWithoutRef<"button">
  )) => {
  const baseStyles =
    "px-5 py-2.5 text-sm font-medium tracking-wide relative cursor-pointer transition-all duration-200 inline-block text-center";

  const variantStyles = {
    primary:
      "bg-[var(--vcmv-gold)] text-[var(--vcmv-charcoal)] rounded-full hover:bg-[color-mix(in_srgb,var(--vcmv-gold)_82%,white)] hover:-translate-y-0.5",
    secondary:
      "bg-transparent text-[var(--vcmv-taupe)] hover:text-[var(--vcmv-charcoal)] rounded-full",
    dark: "bg-[var(--vcmv-charcoal)] text-[var(--vcmv-ivory)] rounded-full hover:bg-[var(--vcmv-taupe)] hover:-translate-y-0.5",
    gradient:
      "bg-[var(--vcmv-gold)] text-[var(--vcmv-charcoal)] rounded-full hover:-translate-y-0.5",
  };

  return (
    <Tag
      href={href || undefined}
      className={cn(baseStyles, variantStyles[variant], className)}
      {...props}
    >
      {children}
    </Tag>
  );
};
