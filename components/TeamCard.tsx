import { ViewTransition } from "react";
import Link from "next/link";
import { ArrowUpRight, Mail, Phone } from "lucide-react";
import Photo from "@/components/ui/photo";
import type { TeamMember } from "@/content/team-content";

/**
 * Partner card: portrait with a name plate. With a mouse the plate opens to show a short intro.
 * On phones the call and email buttons sit inside the plate, so each partner is one full card.
 * The portrait glides into the profile page when the card is opened.
 */
export default function TeamCard({
  member,
  heading: Heading = "h3",
}: {
  member: TeamMember;
  /** "h2" where the cards come straight after the page title. */
  heading?: "h2" | "h3";
}) {
  const firstName = member.name.split(" ")[0];
  return (
    <article data-touch className="group/person relative transition-[scale] duration-300 has-[a:active]:scale-[0.98]">
      <div className="group/team relative">
        <ViewTransition name={`partner-${member.id}`} share="morph" default="none">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem] bg-vcmv-cream">
            <Photo
              src={member.portrait}
              alt={`${member.name}, ${member.designation} at V C M V & Associates LLP`}
              sizes="(max-width: 767px) 92vw, 33vw"
              className="origin-top object-cover object-top transition-transform duration-1000 ease-(--ease-out-quint) group-hover/team:scale-[1.04] group-data-focus/person:scale-[1.06]"
            />
          </div>
        </ViewTransition>

        <div className="absolute inset-x-2.5 bottom-2.5 rounded-[1.4rem] bg-vcmv-charcoal p-4 max-md:pb-[4.75rem] md:inset-x-3 md:bottom-3 md:rounded-[1.25rem] md:max-lg:inset-x-2 md:max-lg:bottom-2 md:max-lg:p-3.5 lg:p-5">
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0">
              <Heading className="text-2xl text-vcmv-ivory md:max-lg:text-[1.05rem]">{member.name}</Heading>
              <p className="mt-1 text-[0.95rem] leading-snug text-vcmv-cream">{member.focus}</p>
            </div>
            <span
              aria-hidden="true"
              className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-vcmv-brass text-vcmv-charcoal transition-[rotate] duration-500 ease-(--ease-out-quint) group-hover/team:rotate-45 group-data-focus/person:rotate-45 max-md:bg-white/12 max-md:text-vcmv-ivory md:max-lg:hidden"
            >
              <ArrowUpRight className="h-5 w-5" />
            </span>
          </div>
          {/* Mouse and keyboard only; on touch screens the profile page has this text */}
          <div className="hidden grid-rows-[0fr] opacity-0 transition-[grid-template-rows,opacity] duration-500 ease-(--ease-out-quint) group-focus-within/team:grid-rows-[1fr] group-focus-within/team:opacity-100 group-hover/team:grid-rows-[1fr] group-hover/team:opacity-100 lg:[@media(hover:hover)]:grid">
            <div className="overflow-hidden">
              <p className="pt-3 text-[1.0625rem] leading-normal text-vcmv-ivory">{member.summary}</p>
            </div>
          </div>
        </div>

        <Link
          href={`/team/${member.id}`}
          aria-label={`${member.name}, view profile`}
          className="absolute inset-0 rounded-[1.75rem]"
        />
      </div>

      <div className="grid grid-cols-[1.5fr_1fr] gap-2 max-md:absolute max-md:inset-x-6 max-md:bottom-6 max-md:z-10 md:mt-3">
        <a
          href={`tel:${member.phone.replace(/\s+/g, "")}`}
          aria-label={`Call ${member.name}`}
          className="flex min-h-12 items-center justify-center gap-2 whitespace-nowrap rounded-full px-3 text-[0.95rem] font-medium no-underline transition-colors duration-300 max-md:accent-fill max-md:text-vcmv-ink md:bg-vcmv-charcoal md:text-vcmv-accent md:hover:bg-vcmv-taupe"
        >
          <Phone aria-hidden="true" className="h-4 w-4 shrink-0" />
          Call {firstName}
        </a>
        <a
          href={`mailto:${member.email}`}
          aria-label={`Email ${member.name}`}
          className="flex min-h-12 items-center justify-center gap-2 rounded-full border border-vcmv-charcoal/25 text-[0.95rem] font-medium text-vcmv-charcoal no-underline transition-colors duration-300 hover:border-vcmv-charcoal hover:bg-vcmv-charcoal hover:text-vcmv-ivory max-md:border-white/30 max-md:text-vcmv-ivory"
        >
          <Mail aria-hidden="true" className="h-4 w-4 md:max-lg:hidden" />
          Email
        </a>
      </div>
    </article>
  );
}
