import { LOGO } from "@/lib/logo";
import { cn } from "@/lib/utils";

/** The firm's logo. `onLight` is for pale backgrounds: green letters, and the icon gets its green tile. */
export default function BrandLogo({ className, onLight = false }: { className?: string; onLight?: boolean }) {
  return (
    <svg
      viewBox={`0 0 ${LOGO.width} ${LOGO.height}`}
      role="img"
      aria-label="V C M V & Associates LLP, Chartered Accountants"
      className={cn(
        "w-auto shrink-0 transition-colors duration-300",
        onLight ? "text-vcmv-charcoal" : "text-vcmv-ivory",
        className
      )}
    >
      <rect
        width={LOGO.tile}
        height={LOGO.height}
        rx={5}
        className={cn("fill-vcmv-charcoal transition-opacity duration-300", !onLight && "opacity-0")}
      />
      <path d={LOGO.icon} className="fill-vcmv-ivory" />
      <path d={LOGO.ink} fill="currentColor" />
      <path d={LOGO.gold} className="fill-vcmv-brass" />
    </svg>
  );
}
