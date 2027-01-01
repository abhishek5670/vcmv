import Image from "next/image";
import { Phone } from "lucide-react";
import Reveal from "@/components/motion/Reveal";
import CTAButton from "@/components/ui/cta-button";
import { teamPageContent, type TeamMember } from "@/content/team-content";
import { enquiryHref, PHONE_HREF } from "@/lib/contact";
import { cn } from "@/lib/utils";

/** A short invitation between sections, for readers who never reach the end of the page. */
export default function ContactStrip({
  question,
  text = "Tell us what happened. We will point you to the right partner.",
  partner,
  topic,
  embedded = false,
  className,
}: {
  question: string;
  text?: string;
  /** Shows this partner and calls their own number. Otherwise all three and the office line. */
  partner?: TeamMember;
  topic?: string;
  /** Inside a container that already has side padding. */
  embedded?: boolean;
  className?: string;
}) {
  const people = partner ? [partner] : teamPageContent.members;

  return (
    <aside aria-label="Contact us" data-place="strip" className={className}>
      <Reveal className={embedded ? undefined : "mx-auto max-w-7xl px-3 sm:px-8 lg:px-12"}>
        <div className="grid gap-5 rounded-[1.5rem] bg-vcmv-accent p-5 text-vcmv-charcoal sm:p-7 lg:grid-cols-[1fr_auto] lg:items-center lg:gap-10">
          <div className={cn("flex gap-3.5 sm:flex-row sm:items-center sm:gap-6", partner ? "items-center" : "flex-col")}>
            <span className="flex shrink-0 -space-x-2.5 sm:-space-x-4">
              {people.map((m) => (
                <Image
                  key={m.id}
                  src={m.portrait}
                  alt=""
                  sizes="80px"
                  className="h-14 w-14 rounded-full border-[3px] border-vcmv-accent bg-vcmv-cream object-cover object-top sm:h-20 sm:w-20"
                />
              ))}
            </span>
            <div className="min-w-0">
              <p className="font-wide text-[clamp(1.3rem,2.4vw,1.9rem)] font-medium leading-tight text-balance">{question}</p>
              <p className="mt-1.5 max-w-[52ch] leading-snug text-vcmv-taupe sm:text-lg">{text}</p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2 sm:flex sm:gap-3">
            <a
              href={partner ? `tel:${partner.phone.replace(/\s+/g, "")}` : PHONE_HREF}
              className="inline-flex min-h-13 items-center justify-center gap-2.5 whitespace-nowrap rounded-full bg-vcmv-charcoal px-4 py-3 font-medium text-vcmv-ivory no-underline transition-[background-color,scale] duration-300 hover:bg-vcmv-taupe active:scale-[0.97] sm:px-7"
            >
              <Phone aria-hidden="true" className="h-4 w-4 shrink-0" />
              {partner ? `Call ${partner.name.split(" ")[0]}` : "Call us"}
            </a>
            <CTAButton
              href={topic ? enquiryHref(topic) : "/contact"}
              variant="outlineDark"
              className="gap-2 whitespace-nowrap px-4 sm:px-7"
            >
              Ask online
            </CTAButton>
          </div>
        </div>
      </Reveal>
    </aside>
  );
}
