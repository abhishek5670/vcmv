import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { IconBrandWhatsapp } from "@tabler/icons-react";
import OfficeStatus from "@/components/footer/OfficeStatus";
import HeadingWords from "@/components/motion/HeadingWords";
import Reveal from "@/components/motion/Reveal";
import RingingPhone from "@/components/motion/RingingPhone";
import CTAButton from "@/components/ui/cta-button";
import { closingCTA, contactTopics } from "@/content/site-content";
import { teamPageContent } from "@/content/team-content";
import { enquiryHref, PHONE_DISPLAY, PHONE_HREF, WHATSAPP_HREF } from "@/lib/contact";

/** Closing invitation used at the end of every page: ask a question on the left, call on the right. */
export default function ClosingCTA({
  heading = closingCTA.heading,
  body = closingCTA.body,
  cta = closingCTA.cta,
}: {
  heading?: string;
  body?: string;
  cta?: string;
}) {
  return (
    <section id="contact" data-place="end of page" className="bg-vcmv-ivory px-3 py-8 sm:px-6 md:py-12">
      <Reveal className="mx-auto max-w-[88rem]">
        <div className="relative isolate grid gap-8 overflow-hidden rounded-[2rem] bg-vcmv-gold p-3 sm:p-5 lg:grid-cols-[1.45fr_1fr] lg:gap-10">
          <span aria-hidden="true" className="cta-glow absolute -z-10" />

          <div className="flex flex-col items-start px-3 pt-6 sm:px-5 sm:pt-6 lg:py-8 lg:pl-9">
            <h2 className="max-w-[16ch] text-[clamp(2.3rem,5vw,4.25rem)] [--mark:var(--vcmv-charcoal)]">
              <HeadingWords text={heading} mark={heading.split(" ").at(-1)} />
            </h2>
            <p className="mt-4 max-w-[42ch] text-lg text-vcmv-charcoal">{body}</p>

            <p id="topics" className="mt-7 font-medium text-vcmv-charcoal">
              What do you need help with?
            </p>
            <ul aria-labelledby="topics" className="mt-3 flex flex-wrap gap-2">
              {contactTopics.map(({ label, service }) => (
                <li key={label}>
                  <Link
                    href={enquiryHref(service)}
                    className="group/topic inline-flex min-h-11 items-center gap-1.5 rounded-full bg-white/85 px-4 font-medium text-vcmv-charcoal no-underline transition-[background-color,color,scale] duration-300 hover:bg-vcmv-charcoal hover:text-vcmv-ivory active:scale-95"
                  >
                    {label}
                    <ArrowUpRight
                      aria-hidden="true"
                      className="h-4 w-4 transition-transform duration-300 group-hover/topic:rotate-45"
                    />
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row lg:mt-auto lg:pt-10">
              <CTAButton href="/contact" variant="dark">
                {cta}
              </CTAButton>
              <a
                href={WHATSAPP_HREF}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-13 items-center justify-center gap-2.5 whitespace-nowrap rounded-full border border-vcmv-charcoal/50 px-7 py-3 font-medium text-vcmv-charcoal no-underline transition-[background-color,scale] duration-300 hover:bg-vcmv-charcoal/10 active:scale-[0.97]"
              >
                <IconBrandWhatsapp aria-hidden="true" className="h-5 w-5" stroke={1.75} />
                Chat on WhatsApp
              </a>
            </div>
          </div>

          {/* The whole card is the call button */}
          <a
            href={PHONE_HREF}
            aria-label={`Call the office on ${PHONE_DISPLAY}`}
            className="group/call flex flex-col justify-between gap-6 rounded-[1.5rem] bg-vcmv-ink p-6 text-vcmv-cream no-underline transition-[scale] duration-300 active:scale-[0.98] sm:p-8 lg:p-6"
          >
            {/* Small round portraits, or three tall ones that fill the card on desktop */}
            <span className="flex items-center justify-between gap-4 lg:min-h-44 lg:flex-1 lg:items-stretch">
              <span className="flex -space-x-4 lg:flex-1 lg:gap-2 lg:space-x-0">
                {teamPageContent.members.map((m) => (
                  <Image
                    key={m.id}
                    src={m.portrait}
                    alt=""
                    sizes="(max-width: 1023px) 80px, 240px"
                    className="h-16 w-16 rounded-full border-[3px] border-vcmv-ink bg-vcmv-cream object-cover object-top transition-[margin] duration-500 ease-(--ease-out-quint) max-lg:group-hover/call:mr-2 sm:h-20 sm:w-20 lg:h-full lg:max-h-72 lg:w-0 lg:flex-1 lg:rounded-2xl lg:border-0"
                  />
                ))}
              </span>
              <RingingPhone className="sm:h-16 sm:w-16 lg:hidden" />
            </span>
            <span className="block">
              <span className="flex items-end justify-between gap-4">
                <span className="block">
                  <span className="block text-lg">Prefer to talk? Call us.</span>
                  <span className="mt-2 block whitespace-nowrap font-wide text-[clamp(1.75rem,8.2vw,2.6rem)] font-medium leading-none tracking-[-0.02em] text-vcmv-ivory tabular-nums transition-colors duration-300 group-hover/call:text-vcmv-accent lg:text-[clamp(1.6rem,2.45vw,2.4rem)]">
                    {PHONE_DISPLAY}
                  </span>
                </span>
                <RingingPhone className="hidden lg:grid" />
              </span>
              <span className="mt-5 block border-t border-white/15 pt-4">
                <OfficeStatus />
                <span className="mt-1 block">Monday to Friday, 9:30 am to 6:30 pm</span>
              </span>
            </span>
          </a>
        </div>
      </Reveal>
    </section>
  );
}
