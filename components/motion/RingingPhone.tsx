import { Phone } from "lucide-react";
import { cn } from "@/lib/utils";

/** Phone icon in a disc that rings for a moment, rests, then rings again. Still when motion is reduced. */
export default function RingingPhone({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn("relative grid h-14 w-14 shrink-0 place-items-center rounded-full bg-vcmv-accent text-vcmv-ink", className)}
    >
      <span className="absolute inset-0 rounded-full bg-vcmv-accent opacity-0 motion-safe:animate-ring-halo" />
      <Phone className="relative h-[42%] w-[42%] motion-safe:animate-ring" />
    </span>
  );
}
