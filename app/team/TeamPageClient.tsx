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
        <ul className="mx-auto grid max-w-7xl gap-3 px-5 py-8 sm:px-8 md:grid-cols-3 md:gap-5 md:py-12 lg:gap-7 lg:px-12">
          {members.map((member) => (
            <li key={member.id}>
              <TeamCard member={member} />
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
