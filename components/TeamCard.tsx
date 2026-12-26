import { ViewTransition } from "react";
import Link from "next/link";
import { ArrowUpRight, Mail, Phone } from "lucide-react";
import Photo from "@/components/ui/photo";
import type { TeamMember } from "@/content/team-content";

/**
 * Partner card: portrait with a name plate that opens on hover to show a short intro.
 * On phones the portrait sits beside the name, so all three partners fit on one screen.
 * The portrait glides into the profile page when the card is opened.
 */
export default function TeamCard({ member }: { member: TeamMember }) {
  return (
    <article className="max-md:relative max-md:grid max-md:grid-cols-[38%_1fr] max-md:grid-rows-[1fr_auto] max-md:overflow-hidden max-md:rounded-[1.5rem] max-md:bg-vcmv-charcoal">
      <div className="group/team max-md:contents md:relative">
        <ViewTransition name={`partner-${member.id}`} share="morph" default="none">
          <div className="relative aspect-[4/5] overflow-hidden bg-vcmv-cream max-md:row-span-2 max-md:aspect-auto max-md:min-h-44 md:rounded-[1.75rem]">
            <Photo
              src={member.portrait}
              alt={`${member.name}, ${member.designation} at V C M V & Associates LLP`}
              sizes="(max-width: 767px) 40vw, 33vw"
              className="object-cover object-top transition-transform duration-1000 ease-(--ease-out-quint) group-hover/team:scale-[1.04]"
            />
          </div>
        </ViewTransition>

        <div className="bg-vcmv-charcoal p-4 md:absolute md:inset-x-3 md:bottom-3 md:rounded-[1.25rem] md:max-lg:inset-x-2 md:max-lg:bottom-2 md:max-lg:p-3.5 lg:p-5">
          <div className="flex items-center justify-between gap-2 max-md:items-start md:gap-3">
            <div className="min-w-0">
              <h3 className="text-[1.1rem] text-vcmv-ivory md:text-xl md:max-lg:text-[1.05rem] lg:text-2xl">{member.name}</h3>
              <p className="mt-1 text-[0.95rem] leading-snug text-vcmv-cream">{member.focus}</p>
            </div>
            <span
              aria-hidden="true"
              className="grid h-7 w-7 shrink-0 md:h-10 md:w-10 place-items-center rounded-full bg-vcmv-brass md:max-lg:hidden text-vcmv-charcoal transition-[rotate] duration-500 ease-(--ease-out-quint) group-hover/team:rotate-45"
            >
              <ArrowUpRight className="h-4 w-4 md:h-5 md:w-5" />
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

      <div className="grid grid-cols-2 gap-2 max-md:relative max-md:z-10 max-md:px-4 max-md:pb-4 md:mt-3">
        {[
          { label: "Call", href: `tel:${member.phone.replace(/\s+/g, "")}`, Icon: Phone },
          { label: "Email", href: `mailto:${member.email}`, Icon: Mail },
        ].map(({ label, href, Icon }) => (
          <a
            key={label}
            href={href}
            aria-label={`${label} ${member.name}`}
            className="flex min-h-12 items-center justify-center gap-2 rounded-full border border-vcmv-charcoal/25 text-[0.95rem] font-medium text-vcmv-charcoal no-underline max-md:min-h-11 max-md:border-white/30 max-md:text-vcmv-ivory transition-colors duration-300 hover:border-vcmv-charcoal hover:bg-vcmv-charcoal hover:text-vcmv-ivory"
          >
            <Icon aria-hidden="true" className="h-4 w-4" />
            {label}
          </a>
        ))}
      </div>
    </article>
  );
}
