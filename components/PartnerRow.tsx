import { ViewTransition } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Photo from "@/components/ui/photo";
import type { TeamMember } from "@/content/team-content";

/** Compact link to a partner's profile: small portrait, name and focus. */
export default function PartnerRow({ member }: { member: TeamMember }) {
  return (
    <Link
      href={`/team/${member.id}`}
      className="group/next flex items-center gap-4 rounded-[1.25rem] bg-white p-3 no-underline transition-colors duration-300 hover:bg-vcmv-cream md:gap-5"
    >
      <ViewTransition name={`partner-${member.id}`} share="morph" default="none">
        <div className="relative h-20 w-16 shrink-0 overflow-hidden rounded-xl bg-vcmv-cream">
          <Photo src={member.portrait} alt="" sizes="64px" className="object-cover object-top" />
        </div>
      </ViewTransition>
      <span className="min-w-0 flex-1">
        <span className="block font-wide text-xl font-medium leading-tight">{member.name}</span>
        <span className="mt-1 block text-[0.95rem] leading-snug text-vcmv-taupe">{member.focus}</span>
      </span>
      <ArrowUpRight
        aria-hidden="true"
        className="mr-3 h-5 w-5 shrink-0 transition-[translate] duration-500 ease-(--ease-out-quint) group-hover/next:-translate-y-1 group-hover/next:translate-x-1"
      />
    </Link>
  );
}
