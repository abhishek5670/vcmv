"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight, Search } from "lucide-react";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/motion/Reveal";
import ClosingCTA from "@/components/ClosingCTA";
import ContactStrip from "@/components/ContactStrip";
import { insightsPageContent } from "@/content/insights-content";
import { cn } from "@/lib/utils";

function ReadLink({ href, title }: { href: string; title: string }) {
  // Articles without a page yet use "#"
  if (href === "#") return null;
  return (
    <Link
      href={href}
      className="mt-4 inline-flex items-center gap-2 self-start py-2 font-medium underline decoration-vcmv-gold decoration-2 underline-offset-4"
    >
      Read article<span className="sr-only">: {title}</span>
      <ArrowRight aria-hidden="true" className="h-4 w-4" />
    </Link>
  );
}

export default function InsightsPageClient() {
  const { hero, categories, featured, articles } = insightsPageContent;
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");

  const reduce = useReducedMotion();

  const all = [featured, ...articles];
  const isFiltering = category !== "All" || query.trim() !== "";
  const q = query.trim().toLowerCase();
  const shown = isFiltering
    ? all.filter(
        (a) =>
          (category === "All" || a.category === category) &&
          (a.title.toLowerCase().includes(q) || a.excerpt.toLowerCase().includes(q))
      )
    : articles;
  // Only offer filters that lead somewhere
  const used = categories.filter((c) => c === "All" || all.some((a) => a.category === c));

  return (
    <>
      <PageHero heading={hero.heading} description={hero.description} />

      <section aria-label="Articles" className="bg-vcmv-ivory">
        <div className="mx-auto max-w-7xl px-3 pb-6 pt-8 sm:px-8 md:pt-12 lg:px-12">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
            <div className="relative lg:w-80 lg:shrink-0">
              <Search
                aria-hidden="true"
                className="pointer-events-none absolute left-5 top-1/2 h-5 w-5 -translate-y-1/2 text-vcmv-taupe"
              />
              <input
                type="search"
                aria-label="Search insights"
                placeholder="Search insights"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="h-13 w-full rounded-full border border-vcmv-taupe/50 bg-white pl-13 pr-5 text-base text-vcmv-charcoal placeholder:text-vcmv-taupe focus:border-vcmv-charcoal"
              />
            </div>
            <div className="flex flex-wrap gap-1.5 sm:gap-2">
              {used.map((c) => (
                <button
                  key={c}
                  type="button"
                  aria-pressed={category === c}
                  onClick={() => setCategory(c)}
                  className={cn(
                    "min-h-11 cursor-pointer rounded-full px-3.5 text-[0.9rem] sm:px-5 sm:text-base font-medium transition-colors duration-300",
                    category === c
                      ? "bg-vcmv-charcoal text-vcmv-ivory"
                      : "bg-vcmv-cream/70 text-vcmv-charcoal hover:bg-vcmv-cream"
                  )}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          {!isFiltering && (
            <Reveal className="mt-8">
              <article className="grid gap-5 rounded-[1.75rem] bg-vcmv-charcoal px-6 py-9 sm:p-12 lg:grid-cols-[1.6fr_1fr] lg:items-end lg:gap-16 lg:p-12">
                <div>
                  <p className="text-vcmv-gold">
                    {featured.category}, <time>{featured.date}</time>
                  </p>
                  <h2 className="mt-4 text-[clamp(1.8rem,3.8vw,3.1rem)] text-vcmv-ivory">{featured.title}</h2>
                </div>
                <div className="flex flex-col text-vcmv-ivory">
                  <p className="text-lg text-vcmv-cream">{featured.excerpt}</p>
                  <ReadLink href={featured.href} title={featured.title} />
                </div>
              </article>
            </Reveal>
          )}

          {!isFiltering && (
            <ContactStrip
              question="Not sure if a change affects you?"
              text="Ask a partner. We will tell you what it means for your case."
              embedded
              className="mt-3"
            />
          )}

          <ul className="relative mt-3 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence initial={false} mode="popLayout">
              {shown.map((a, i) => (
                <motion.li
                  key={a.id}
                  layout={reduce ? false : "position"}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, transition: { duration: 0.15 } }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Reveal delay={(i % 3) * 0.08} className="flex h-full flex-col rounded-[1.5rem] bg-white p-6 sm:p-8">
                    <p className="text-[0.95rem] text-vcmv-taupe">
                      {a.category}, <time>{a.date}</time>
                    </p>
                    <h3 className="mt-4 text-[1.4rem] leading-tight">{a.title}</h3>
                    <p className="mt-3 text-vcmv-taupe">{a.excerpt}</p>
                    <ReadLink href={a.href} title={a.title} />
                  </Reveal>
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>

          <div aria-live="polite">
            {shown.length === 0 && (
              <div className="rounded-[1.5rem] bg-white px-6 py-14 text-center">
                <p className="text-xl">No articles match that search.</p>
                <button
                  type="button"
                  onClick={() => {
                    setCategory("All");
                    setQuery("");
                  }}
                  className="mt-3 min-h-11 cursor-pointer font-medium underline decoration-vcmv-gold decoration-2 underline-offset-4"
                >
                  Show all articles
                </button>
              </div>
            )}
          </div>

          <p className="mt-8 max-w-[70ch] px-2 text-vcmv-taupe sm:px-0">
            Articles keep their original publication dates. Tax rates, thresholds and deadlines change, so
            check current figures before relying on them.
          </p>
        </div>
      </section>

      <ClosingCTA />
    </>
  );
}
