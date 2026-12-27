import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

const variants = {
  /** Only for reaching the firm */
  contact:
    "accent-fill text-vcmv-ink hover:brightness-105",
  accent: "bg-vcmv-gold text-vcmv-charcoal hover:bg-vcmv-cream",
  dark: "bg-vcmv-charcoal text-vcmv-ivory hover:bg-vcmv-taupe",
  outlineLight: "border border-white/35 text-vcmv-ivory hover:border-white hover:bg-white/10",
  outlineDark:
    "border border-vcmv-charcoal/30 text-vcmv-charcoal hover:border-vcmv-charcoal hover:bg-vcmv-charcoal/5",
};

/** The one button style used for page-level actions. */
export default function CTAButton({
  href,
  children,
  variant = "accent",
  arrow = true,
  className,
}: {
  href: string;
  children: React.ReactNode;
  variant?: keyof typeof variants;
  arrow?: boolean;
  className?: string;
}) {
  return (
    <Link
      href={href}
      data-touch
      className={cn(
        "group/cta inline-flex min-h-13 items-center justify-center gap-3 rounded-full px-7 py-3 text-base font-medium no-underline transition-[color,background-color,border-color,scale] duration-300 active:scale-[0.97]",
        variants[variant],
        className
      )}
    >
      {children}
      {arrow && (
        <ArrowRight
          aria-hidden="true"
          className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover/cta:translate-x-1 group-data-focus/cta:translate-x-1"
        />
      )}
    </Link>
  );
}
