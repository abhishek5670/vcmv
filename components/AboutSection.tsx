import CTAButton from "@/components/ui/cta-button";
import ScrollWords from "@/components/motion/ScrollWords";
import CountUp from "@/components/motion/CountUp";
import { aboutContent } from "@/content/site-content";

export default function AboutSection() {
  return (
    <section id="about" aria-labelledby="about-heading" className="bg-vcmv-ivory">
      <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8 md:py-14 lg:px-12 lg:py-16">
        <h2 id="about-heading" className="sr-only">
          About the firm
        </h2>
        <ScrollWords
          text={aboutContent.statement}
          className="max-w-[28ch] font-wide text-[clamp(1.8rem,4vw,3.4rem)] font-medium leading-[1.16] tracking-[-0.02em] text-vcmv-charcoal text-balance md:max-w-none"
        />

        <div className="mt-8 grid gap-10 md:mt-12 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
          <div>
            <p className="max-w-[42ch] text-lg text-vcmv-taupe">{aboutContent.body}</p>
            <CTAButton href="/about" variant="dark" className="mt-8">
              {aboutContent.cta}
            </CTAButton>
          </div>

          <dl className="grid grid-cols-2 gap-x-6 gap-y-10 self-end lg:grid-cols-[auto_auto_auto_auto] lg:justify-between">
            {aboutContent.stats.map((stat) => (
              <div key={stat.label} className="flex flex-col-reverse justify-end gap-2">
                <dt className="max-w-[9rem] text-base leading-snug text-vcmv-taupe">{stat.label}</dt>
                <dd className="font-wide text-[clamp(2.75rem,4vw,3.6rem)] font-medium leading-none tracking-[-0.03em] text-vcmv-charcoal">
                  <CountUp value={stat.value} />
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
