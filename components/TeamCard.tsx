import { ViewTransition } from "react";
import Link from "next/link";
import { ArrowUpRight, Mail, Phone } from "lucide-react";
import Photo from "@/components/ui/photo";
import type { TeamMember } from "@/content/team-content";

/**
 * Partner card: portrait with a name plate that opens on hover to show a short intro.
 * The portrait glides into the profile page when the card is opened.
 */
export default function TeamCard({ member }: { member: TeamMember }) {
  return (
    <article>
      <div className="group/team relative">
        <ViewTransition name={`partner-${member.id}`} share="morph" default="none">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem] bg-vcmv-cream">
            <Photo
              src={member.portrait}
              alt={`${member.name}, ${member.designation} at V C M V & Associates LLP`}
              sizes="(max-width: 767px) 85vw, 33vw"
              className="object-cover object-top transition-transform duration-1000 ease-(--ease-out-quint) group-hover/team:scale-[1.04]"
            />
          </div>
        </ViewTransition>

        <div className="absolute inset-x-3 bottom-3 rounded-[1.25rem] bg-vcmv-charcoal p-4 md:max-lg:inset-x-2 md:max-lg:bottom-2 md:max-lg:p-3.5 lg:p-5">
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0">
              <h3 className="text-xl text-vcmv-ivory md:max-lg:text-[1.05rem] lg:text-2xl">{member.name}</h3>
              <p className="mt-1 text-[0.95rem] leading-snug text-vcmv-cream">{member.focus}</p>
            </div>
            <span
              aria-hidden="true"
              className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-vcmv-brass md:max-lg:hidden text-vcmv-charcoal transition-[rotate] duration-500 ease-(--ease-out-quint) group-hover/team:rotate-45"
            >
              <ArrowUpRight className="h-5 w-5" />
            </span>
          </div>
          {/* Mouse and keyboard only; on touch screens the profile page has this text */}
          <div className="hidden grid-rows-[0fr] opacity-0 transition-[grid-template-rows,opacity] duration-500 ease-(--ease-out-quint) group-focus-within/team:grid-rows-[1fr] group-focus-within/team:opacity-100 group-hover/team:grid-rows-[1fr] group-hover/team:opacity-100 lg:[@media(hover:hover)]:grid">
            <div className="overflow-hidden">
              <p className="pt-3 font-serif text-[1.0625rem] leading-normal text-vcmv-ivory">{member.summary}</p>
            </div>
          </div>
        </div>

        <Link
          href={`/team/${member.id}`}
          aria-label={`${member.name}, view profile`}
          className="absolute inset-0 rounded-[1.75rem]"
        />
      </div>

      <div className="mt-3 grid grid-cols-2 gap-2">
        {[
          { label: "Call", href: `tel:${member.phone.replace(/\s+/g, "")}`, Icon: Phone },
          { label: "Email", href: `mailto:${member.email}`, Icon: Mail },
        ].map(({ label, href, Icon }) => (
          <a
            key={label}
            href={href}
            aria-label={`${label} ${member.name}`}
            className="flex min-h-12 items-center justify-center gap-2 rounded-full border border-vcmv-charcoal/25 text-[0.95rem] font-medium text-vcmv-charcoal no-underline transition-colors duration-300 hover:border-vcmv-charcoal hover:bg-vcmv-charcoal hover:text-vcmv-ivory"
          >
            <Icon aria-hidden="true" className="h-4 w-4" />
            {label}
          </a>
        ))}
      </div>
    </article>
  );
}
