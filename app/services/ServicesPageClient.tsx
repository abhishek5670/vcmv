import { Fragment } from "react";
import HeadingWords from "@/components/motion/HeadingWords";
import Link from "next/link";
import {
  ArrowUpRight,
  BarChart3,
  Boxes,
  Briefcase,
  Building2,
  Gavel,
  Globe,
  Handshake,
  Landmark,
  Receipt,
  Scale,
  Search,
  ShieldCheck,
  TrendingUp,
  Users,
  type LucideIcon,
} from "lucide-react";
import PageHero from "@/components/PageHero";
import ContactStrip from "@/components/ContactStrip";
import ClosingCTA from "@/components/ClosingCTA";
import Reveal from "@/components/motion/Reveal";
import SpotlightCard from "@/components/motion/SpotlightCard";
import { serviceGroups, servicesOverviewContent } from "@/content/services-content";

const icons: Record<string, LucideIcon> = {
  Scale, Globe, BarChart3, Receipt, Users, ShieldCheck, Gavel,
  TrendingUp, Handshake, Building2, Search, Landmark, Boxes,
};

export default function ServicesPageClient() {
  const { hero, services } = servicesOverviewContent;
  const byHref = new Map(services.map((s) => [s.href, s]));

  return (
    <>
      <PageHero heading={hero.heading} mark="expertise" description={hero.description} />

      <div className="bg-vcmv-ivory">
        <div className="mx-auto max-w-7xl px-3 sm:px-8 lg:px-12">
          {serviceGroups.map((group, g) => (
            <Fragment key={group.id}>
            <section
              aria-labelledby={`group-${group.id}`}
              className="grid gap-8 border-b border-vcmv-charcoal/15 py-10 last:border-b-0 md:py-14 lg:py-16 lg:grid-cols-[1fr_2fr] lg:gap-16"
            >
              <div className="px-2 sm:px-0 lg:sticky lg:top-32 lg:self-start">
                <h2 id={`group-${group.id}`} className="text-[clamp(2.1rem,4.4vw,3.5rem)]"><HeadingWords text={group.title} /></h2>
                <p className="mt-3 max-w-[34ch] text-lg text-vcmv-taupe">{group.intro}</p>
              </div>

              <ul className="grid gap-3 sm:grid-cols-2">
                {group.services.map(({ label, href }, i) => {
                  const service = byHref.get(href);
                  const Icon = icons[service?.icon ?? ""] ?? Briefcase;
                  return (
                    <li key={href} className="sm:last:odd:col-span-2">
                      <Reveal delay={(i % 2) * 0.08} className="h-full">
                        <SpotlightCard className="h-full rounded-[1.5rem] bg-white">
                          <Link href={href} className="group/card relative flex h-full flex-col p-6 no-underline sm:p-8">
                            <span className="flex items-center justify-between text-vcmv-taupe">
                              <Icon aria-hidden="true" className="draw h-7 w-7" strokeWidth={1.5} />
                              <ArrowUpRight
                                aria-hidden="true"
                                className="h-5 w-5 transition-transform duration-300 group-hover/card:-translate-y-0.5 group-hover/card:translate-x-0.5 group-data-focus/spot:-translate-y-1 group-data-focus/spot:translate-x-1"
                              />
                            </span>
                            <h3 className="mt-7 text-2xl leading-tight sm:mt-9">{label}</h3>
                            <p className="mt-2 max-w-[52ch] text-vcmv-taupe">{service?.description}</p>
                          </Link>
                        </SpotlightCard>
                      </Reveal>
                    </li>
                  );
                })}
              </ul>
            </section>
            {/* Once, after the first group */}
            {g === 0 && (
              <ContactStrip question="Cannot tell which one you need?" embedded className="pt-8" />
            )}
            </Fragment>
          ))}
        </div>
      </div>

      <ClosingCTA
        heading="Not sure which service you need?"
        body="Tell us what is going on and we will point you to the right partner."
        cta="Ask a partner"
      />
    </>
  );
}
