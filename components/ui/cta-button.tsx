import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

const variants = {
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
      className={cn(
        "group/cta inline-flex min-h-13 items-center justify-center gap-3 rounded-full px-7 py-3 text-base font-medium no-underline transition-colors duration-300",
        variants[variant],
        className
      )}
    >
      {children}
      {arrow && (
        <ArrowRight
          aria-hidden="true"
          className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover/cta:translate-x-1"
        />
      )}
    </Link>
  );
}
