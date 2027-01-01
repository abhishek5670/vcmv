import PageHero from "@/components/PageHero";
import CardDeck from "@/components/motion/CardDeck";
import ClosingCTA from "@/components/ClosingCTA";
import Reveal from "@/components/motion/Reveal";
import TeamCard from "@/components/TeamCard";
import { teamPageContent } from "@/content/team-content";

export default function TeamPageClient() {
  const { hero, members } = teamPageContent;

  return (
    <>
      <PageHero
        heading={hero.heading}
        mark="partners"
        description={hero.description}
      />

      <section aria-label="Partners" className="bg-vcmv-ivory">
        <CardDeck className="mx-auto grid max-w-7xl gap-4 px-5 py-8 sm:px-8 md:grid-cols-3 md:gap-5 md:py-12 lg:gap-7 lg:px-12">
          {members.map((member, i) => (
            <Reveal key={member.id} delay={i * 0.1}>
              <TeamCard member={member} heading="h2" />
            </Reveal>
          ))}
        </CardDeck>
      </section>

      <ClosingCTA
        heading="Not sure who to call?"
        body="Pick a topic or ring the main line and we will connect you with the right partner."
      />
    </>
  );
}
