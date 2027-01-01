import HeadingWords from "@/components/motion/HeadingWords";
import PageHero from "@/components/PageHero";
import ClosingCTA from "@/components/ClosingCTA";
import Faq from "@/components/Faq";
import ServiceContact from "@/components/ServiceContact";
import ServicePartners from "@/components/ServicePartners";
import Reveal from "@/components/motion/Reveal";
import { Chips, Section } from "@/components/service-blocks";

const forumSteps = [
  { label: "Assessing Officer", abbr: "AO" },
  { label: "Commissioner (Appeals)", abbr: "CIT(A)" },
  { label: "Dispute Resolution Panel", abbr: "DRP" },
  { label: "Income Tax Appellate Tribunal", abbr: "ITAT" },
  { label: "High Court", abbr: "HC" },
];

const areas = [
  "Income Tax",
  "Goods & Services Tax (GST)",
  "Customs",
  "Central Excise",
  "Service Tax",
];

export default function LitigationClient() {
  return (
    <>
      <PageHero
        heading="Strong Representation.\nStrategic Resolution."
        description="Tax disputes require technical knowledge, thorough preparation and the right representation. Our team supports clients across multiple stages of tax litigation with structured, evidence-based advocacy."
      />

      <Section>
        <h2 className="max-w-[16ch] px-2 text-[clamp(2rem,4.2vw,3.25rem)] sm:px-0"><HeadingWords text="We represent clients at every stage." /></h2>
        {/* The forums in the order a dispute moves through them */}
        <ol className="mt-7 grid gap-2 md:mt-10 lg:grid-cols-5 lg:gap-3">
          {forumSteps.map((step, i) => (
            <li key={step.abbr}>
              <Reveal delay={i * 0.08} className="h-full">
                <div
                  className="flex h-full items-center justify-between gap-4 rounded-[1.25rem] px-6 py-5 lg:min-h-56 lg:flex-col lg:items-start lg:rounded-[1.5rem] lg:p-7"
                  style={{
                    backgroundColor: `color-mix(in srgb, var(--vcmv-gold) ${14 + i * 16}%, white)`,
                  }}
                >
                  <span className="font-wide text-2xl font-medium lg:order-last lg:text-3xl">{step.abbr}</span>
                  <span className="text-right text-base leading-snug lg:text-left lg:text-lg">{step.label}</span>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </Section>

      <Section tone="white">
        <div className="grid gap-10 px-2 sm:px-0 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 className="text-[clamp(1.8rem,3.4vw,2.75rem)]"><HeadingWords text="Taxes we litigate" /></h2>
            <div className="mt-8">
              <Chips items={areas} />
            </div>
          </div>
          <div>
            <h2 className="text-[clamp(1.8rem,3.4vw,2.75rem)]"><HeadingWords text="Working with senior counsel" /></h2>
            <p className="mt-6 max-w-[56ch] text-lg text-vcmv-taupe">
              Where matters require representation before High Courts or specialised tax forums, V C M V
              coordinates with experienced senior counsels and tax lawyers to ensure appropriate legal
              representation alongside our technical support.
            </p>
          </div>
        </div>
      </Section>

      <ServiceContact path="/services/litigation" />

      <ServicePartners path="/services/litigation" />

      <Faq path="/services/litigation" />

      <ClosingCTA heading="Facing a tax dispute?" cta="Discuss your dispute" />
    </>
  );
}
