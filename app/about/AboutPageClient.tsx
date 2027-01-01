import HeadingWords from "@/components/motion/HeadingWords";
import PageHero from "@/components/PageHero";
import ContactStrip from "@/components/ContactStrip";
import ClosingCTA from "@/components/ClosingCTA";
import CountUp from "@/components/motion/CountUp";
import Reveal from "@/components/motion/Reveal";
import Steps from "@/components/motion/Steps";
import SpotlightCard from "@/components/motion/SpotlightCard";
import festiveOffice from "@/public/gallery/IMG-20251021-WA0217~2.jpg";
import { aboutPageContent } from "@/content/about-content";

export default function AboutPageClient() {
  const { hero, story, philosophy, approach } = aboutPageContent;

  return (
    <>
      <PageHero
        heading={hero.heading}
        mark="value."
        description={hero.description}
        image={{
          src: festiveOffice,
          alt: "The three partners and team members in festive clothes in front of a wall decorated with marigold garlands",
          focus: "50% 68%",
        }}
      />

      <section className="bg-vcmv-ivory">
        <div className="mx-auto grid max-w-7xl gap-9 px-5 py-10 sm:px-8 md:py-14 lg:py-16 lg:grid-cols-[1.2fr_1fr] lg:gap-24 lg:px-12">
          <Reveal>
            <h2 className="max-w-[18ch] text-[clamp(2.1rem,4.6vw,3.6rem)]"><HeadingWords text={story.heading} /></h2>
            <div className="mt-7 max-w-[62ch] space-y-5 text-lg text-vcmv-taupe">
              {story.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </Reveal>
          <dl className="grid grid-cols-2 gap-3 self-center">
            {story.stats.map((stat, i) => (
              <Reveal
                key={stat.label}
                delay={i * 0.08}
                className="flex min-h-40 flex-col-reverse justify-between rounded-[1.5rem] bg-vcmv-cream/60 p-5 sm:p-7"
              >
                <dt className="leading-snug text-vcmv-taupe">{stat.label}</dt>
                <dd className="font-wide text-[clamp(2.4rem,4.4vw,3.6rem)] font-medium leading-none tracking-[-0.03em]">
                  <CountUp value={stat.value} />
                </dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </section>

      <ContactStrip question="Want to talk it through with a partner?" className="bg-vcmv-ivory pb-8 md:pb-12" />

      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-3 py-10 sm:px-8 md:py-14 lg:px-12 lg:py-16">
          <h2 className="max-w-[18ch] px-2 text-[clamp(2.1rem,4.6vw,3.6rem)] sm:px-0"><HeadingWords text="The principles that guide our work." /></h2>
          <ul className="mt-7 grid gap-3 md:mt-10 md:grid-cols-3">
            {philosophy.map((item, i) => (
              <li key={item.id}>
                <Reveal delay={i * 0.08} className="h-full">
                  <SpotlightCard className="h-full rounded-[1.5rem] bg-vcmv-ivory p-6 sm:p-8">
                    <h3 className="relative text-2xl">{item.title}</h3>
                    <p className="relative mt-3 text-vcmv-taupe">{item.description}</p>
                  </SpotlightCard>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Steps heading="How we work with you." steps={approach} />

      <ClosingCTA
        heading="Ready to work with our team?"
        body="Tell us about your business and what you need."
        cta="Get in touch"
      />
    </>
  );
}
