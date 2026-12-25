import PageHero from "@/components/PageHero";
import TeamCard from "@/components/TeamCard";
import { teamPageContent } from "@/content/team-content";

export default function TeamPageClient() {
  const { hero, members } = teamPageContent;

  return (
    <>
      <PageHero
        heading={hero.heading}
        description={hero.description}
      />

      <section aria-label="Partners" className="bg-vcmv-ivory">
        {/* Phones: swipe sideways, so all three partners stay on one screen */}
        <ul className="no-scrollbar mx-auto flex max-w-7xl snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-5 px-5 py-10 sm:scroll-px-8 sm:px-8 md:grid md:grid-cols-3 md:gap-5 md:overflow-visible md:pb-24 md:pt-16 lg:gap-7 lg:px-12">
          {members.map((member) => (
            <li key={member.id} className="w-[82%] shrink-0 snap-start sm:w-[46%] md:w-auto">
              <TeamCard member={member} />
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
