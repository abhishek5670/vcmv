import { ViewTransition } from "react";
import Link from "next/link";
import { ArrowUpRight, Mail, Phone } from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";
import Photo from "@/components/ui/photo";
import ProfileTabs from "@/components/profile/ProfileTabs";
import { teamPageContent, type TeamMember } from "@/content/team-content";

function Pills({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li key={item} className="rounded-full border border-white/25 px-4 py-2 text-[0.95rem] text-vcmv-ivory">
          {item}
        </li>
      ))}
    </ul>
  );
}

export default function TeamMemberClient({ member }: { member: TeamMember }) {
  const others = teamPageContent.members.filter((m) => m.id !== member.id);
  const contacts = [
    { href: `tel:${member.phone.replace(/\s+/g, "")}`, label: member.phone, short: "Call", Icon: Phone },
    { href: `mailto:${member.email}`, label: member.email, short: "Email", Icon: Mail },
  ];

  const tabs = [
    {
      label: "Experience",
      content: (
        <div className="max-w-[60ch] space-y-4 text-vcmv-cream">
          <p>{member.experience}</p>
          <p>
            <span className="font-medium text-vcmv-ivory">Before V C M V: </span>
            {member.previousExperience}
          </p>
        </div>
      ),
    },
    {
      label: "Expertise",
      content: (
        <div className="space-y-5">
          <Pills items={member.areasOfExpertise} />
          {member.industryExperience.length > 0 && (
            <p className="text-vcmv-cream">
              <span className="font-medium text-vcmv-ivory">Industries: </span>
              {member.industryExperience.join(", ")}
            </p>
          )}
        </div>
      ),
    },
    {
      label: "Education",
      content: (
        <ul className="max-w-[60ch] space-y-3 text-vcmv-cream">
          {member.education.map((item) => (
            <li key={item} className="border-l-2 border-vcmv-brass pl-4 leading-snug">
              {item}
            </li>
          ))}
        </ul>
      ),
    },
  ];

  return (
    <>
      <section className="bg-vcmv-charcoal">
        <div className="mx-auto max-w-7xl px-5 pb-10 pt-24 sm:px-8 lg:px-12 lg:pb-14 lg:pt-28">
          <Breadcrumbs />

          {/* Phones: small portrait beside the name. Larger screens: portrait column, all on one screen. */}
          <div className="mt-3 grid grid-cols-[7rem_minmax(0,1fr)] items-center gap-x-5 sm:grid-cols-[10rem_minmax(0,1fr)] md:grid-cols-[minmax(0,17rem)_minmax(0,1fr)] md:grid-rows-[auto_1fr] md:items-start md:gap-x-10 lg:grid-cols-[minmax(0,min(27rem,calc((100svh-13rem)*0.8)))_minmax(0,1fr)] lg:gap-x-16">
            <ViewTransition name={`partner-${member.id}`} share="morph" default="none">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[1.25rem] bg-vcmv-cream md:row-span-2 md:rounded-[1.75rem]">
                <Photo
                  src={member.portrait}
                  alt={`${member.name}, ${member.designation} at V C M V & Associates LLP`}
                  preload
                  sizes="(max-width: 639px) 112px, (max-width: 767px) 160px, 432px"
                  className="object-cover object-top"
                />
              </div>
            </ViewTransition>

            <div>
              <p className="font-medium leading-snug text-vcmv-brass md:text-lg">
                {member.designation}, {member.focus}
              </p>
              <h1 className="mt-2 text-[clamp(1.9rem,5vw,4rem)] leading-[1.05] tracking-[-0.03em] text-vcmv-ivory">
                {member.name}
              </h1>
            </div>

            <div className="max-md:col-span-2">
              <p className="mt-6 max-w-[46ch] font-serif text-xl leading-relaxed text-vcmv-ivory md:mt-4">
                {member.summary}
              </p>
              <div className="mt-5 flex flex-wrap gap-2 sm:gap-3">
                {contacts.map(({ href, label, short, Icon }) => (
                  <a
                    key={href}
                    href={href}
                    aria-label={`${short} ${member.name}: ${label}`}
                    className="inline-flex min-h-12 items-center justify-center gap-2.5 whitespace-nowrap rounded-full border border-white/30 px-5 font-medium text-vcmv-ivory no-underline transition-colors duration-300 hover:border-vcmv-brass hover:bg-vcmv-brass hover:text-vcmv-charcoal max-sm:flex-1"
                  >
                    <Icon aria-hidden="true" className="h-4 w-4" />
                    <span className="sm:hidden">{short}</span>
                    <span className="hidden sm:inline">{label}</span>
                  </a>
                ))}
              </div>
              <div className="mt-8">
                <ProfileTabs key={member.id} tabs={tabs} />
              </div>
            </div>
          </div>
        </div>
      </section>

      <nav aria-label="Other partners" className="bg-vcmv-sand">
        <ul className="mx-auto grid max-w-7xl gap-2 px-3 py-4 sm:px-8 md:grid-cols-2 md:gap-4 md:py-8 lg:px-12">
          {others.map((m) => (
            <li key={m.id}>
              <Link
                href={`/team/${m.id}`}
                className="group/next flex items-center gap-4 rounded-[1.25rem] bg-white p-3 no-underline transition-colors duration-300 hover:bg-vcmv-cream md:gap-5"
              >
                <ViewTransition name={`partner-${m.id}`} share="morph" default="none">
                  <div className="relative h-20 w-16 shrink-0 overflow-hidden rounded-xl bg-vcmv-cream">
                    <Photo src={m.portrait} alt="" sizes="64px" className="object-cover object-top" />
                  </div>
                </ViewTransition>
                <span className="min-w-0 flex-1">
                  <span className="block font-wide text-xl font-medium leading-tight">{m.name}</span>
                  <span className="mt-1 block text-[0.95rem] leading-snug text-vcmv-taupe">{m.focus}</span>
                </span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="mr-3 h-5 w-5 shrink-0 transition-[translate] duration-500 ease-(--ease-out-quint) group-hover/next:-translate-y-1 group-hover/next:translate-x-1"
                />
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
