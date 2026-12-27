import HeadingWords from "@/components/motion/HeadingWords";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import Reveal from "@/components/motion/Reveal";
import SpotlightCard from "@/components/motion/SpotlightCard";
import { cn } from "@/lib/utils";

/** Building blocks shared by the service pages. */

const headingClass = "max-w-[20ch] px-2 text-[clamp(2rem,4.2vw,3.25rem)] sm:px-0";

export function Section({
  children,
  tone = "ivory",
}: {
  children: React.ReactNode;
  tone?: "ivory" | "white";
}) {
  return (
    <section className={tone === "white" ? "bg-white" : "bg-vcmv-ivory"}>
      <div className="mx-auto max-w-7xl px-3 py-10 sm:px-8 md:py-14 lg:px-12 lg:py-16">{children}</div>
    </section>
  );
}

export function CardGrid({
  heading,
  items,
  columns = 3,
  tone = "ivory",
}: {
  heading: string;
  items: { title: string; description: string; href?: string }[];
  columns?: 2 | 3;
  tone?: "ivory" | "white";
}) {
  return (
    <Section tone={tone}>
      <h2 className={headingClass}><HeadingWords text={heading} /></h2>
      <ul
        className={cn(
          "mt-7 grid gap-3 md:mt-10 md:grid-cols-6",
          // Rows are always filled: short last rows stretch across the width
          columns === 3
            ? "md:*:col-span-3 lg:*:col-span-2 md:max-lg:*:last:odd:col-span-6 lg:[&>:last-child:nth-child(3n+1)]:col-span-6 lg:[&>:last-child:nth-child(3n+2)]:col-span-3 lg:[&>:nth-last-child(2):nth-child(3n+1)]:col-span-3"
            : "md:*:col-span-3 md:*:last:odd:col-span-6"
        )}
      >
        {items.map((item, i) => (
          <li key={item.title}>
            <Reveal delay={(i % columns) * 0.08} className="h-full">
              <SpotlightCard
                className={cn(
                  "h-full rounded-[1.5rem] p-6 sm:p-8",
                  tone === "white" ? "bg-vcmv-ivory" : "bg-white"
                )}
              >
                <div className="relative">
                  <h3 className="text-2xl leading-tight">{item.title}</h3>
                  <p className="mt-3 max-w-[60ch] text-vcmv-taupe">{item.description}</p>
                  {item.href && (
                    <Link
                      href={item.href}
                      className="mt-4 inline-flex items-center gap-2 py-2 font-medium text-vcmv-charcoal underline decoration-vcmv-gold decoration-2 underline-offset-4 hover:decoration-vcmv-charcoal"
                    >
                      Read more
                      <span className="sr-only"> about {item.title}</span>
                      <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                    </Link>
                  )}
                </div>
              </SpotlightCard>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}

export function Chips({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2 md:gap-3">
      {items.map((item, i) => (
        <li key={item}>
          <Reveal
            delay={i * 0.04}
            className="rounded-full bg-vcmv-cream/70 px-4 py-2.5 text-base font-medium leading-tight md:px-6 md:py-3.5 md:text-lg"
          >
            {item}
          </Reveal>
        </li>
      ))}
    </ul>
  );
}

export function ListPanel({
  heading,
  intro,
  items,
  dark = false,
}: {
  heading: string;
  intro?: string;
  items: string[];
  dark?: boolean;
}) {
  return (
    <Reveal
      className={cn(
        "h-full rounded-[1.75rem] px-6 py-8 sm:p-10 lg:p-12",
        dark ? "bg-vcmv-charcoal text-vcmv-cream" : "bg-vcmv-cream/70 text-vcmv-charcoal"
      )}
    >
      <h2 className={cn("text-[clamp(1.8rem,3.4vw,2.75rem)]", dark && "text-vcmv-ivory")}><HeadingWords text={heading} /></h2>
      {intro && <p className="mt-3 max-w-[44ch] text-lg">{intro}</p>}
      <ul className="mt-8 space-y-4">
        {items.map((item, i) => (
          <li key={item} style={{ "--draw-delay": `${300 + i * 90}ms` } as React.CSSProperties} className="flex gap-3 text-lg leading-snug">
            <Check
              aria-hidden="true"
              className={cn("draw mt-0.5 h-5 w-5 shrink-0", dark ? "text-vcmv-gold" : "text-vcmv-taupe")}
            />
            {item}
          </li>
        ))}
      </ul>
    </Reveal>
  );
}
