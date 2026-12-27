import HeadingWords from "@/components/motion/HeadingWords";
import CTAButton from "@/components/ui/cta-button";
import Reveal from "@/components/motion/Reveal";
import CardDeck from "@/components/motion/CardDeck";
import TeamCard from "@/components/TeamCard";
import { teamPageContent } from "@/content/team-content";

export default function TeamSection() {
  const { hero, members } = teamPageContent;

  return (
    <section id="team" className="overflow-clip bg-vcmv-sand">
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 md:py-14 lg:px-12 lg:py-16">
        <div className="grid gap-5 md:grid-cols-[1.3fr_1fr] md:items-end md:gap-12">
          <h2 className="max-w-[14ch] text-[clamp(2.1rem,5vw,4rem)]"><HeadingWords text={hero.heading} mark="partners" /></h2>
          <p className="max-w-[46ch] text-xl leading-relaxed text-vcmv-charcoal">{hero.description}</p>
        </div>

        <CardDeck className="mt-7 grid gap-4 md:mt-10 md:grid-cols-3 md:gap-5 lg:gap-7">
          {members.map((member, i) => (
            <Reveal key={member.id} delay={i * 0.1}>
              <TeamCard member={member} />
            </Reveal>
          ))}
        </CardDeck>

        <CTAButton href="/team" variant="outlineDark" className="mt-7">
          See full profiles
        </CTAButton>
      </div>
    </section>
  );
}
