import CTAButton from "@/components/ui/cta-button";
import Reveal from "@/components/motion/Reveal";
import TeamCard from "@/components/TeamCard";
import { teamPageContent } from "@/content/team-content";

export default function TeamSection() {
  const { hero, members } = teamPageContent;

  return (
    <section id="team" className="overflow-hidden bg-vcmv-sand">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-28 lg:px-12 lg:py-36">
        <div className="grid gap-5 md:grid-cols-[1.3fr_1fr] md:items-end md:gap-12">
          <h2 className="max-w-[14ch] text-[clamp(2.1rem,5vw,4rem)]">{hero.heading}</h2>
          <p className="max-w-[46ch] font-serif text-xl leading-relaxed text-vcmv-charcoal">{hero.description}</p>
        </div>

        {/* Phones: swipe sideways, with the next partner peeking in. The row appears as one,
            so no card is still fading while it is being swiped. */}
        <Reveal>
        <ul className="no-scrollbar -mx-5 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-5 px-5 pb-2 sm:-mx-8 sm:scroll-px-8 sm:px-8 md:mx-0 md:mt-16 md:grid md:grid-cols-3 md:gap-5 md:overflow-visible md:px-0 lg:gap-7">
          {members.map((member) => (
            <li key={member.id} className="w-[82%] shrink-0 snap-start sm:w-[46%] md:w-auto">
              <TeamCard member={member} />
            </li>
          ))}
        </ul>
        </Reveal>

        <CTAButton href="/team" variant="outlineDark" className="mt-10">
          See full profiles
        </CTAButton>
      </div>
    </section>
  );
}
