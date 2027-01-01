import PageHero from "@/components/PageHero";
import ClosingCTA from "@/components/ClosingCTA";
import Faq from "@/components/Faq";
import ServiceContact from "@/components/ServiceContact";
import ServicePartners from "@/components/ServicePartners";
import { ListPanel, Section } from "@/components/service-blocks";

const inbound = [
  "Indian entry structuring and entity selection",
  "Investment structures and holding company advisory",
  "Permanent Establishment analysis and management",
  "Cross-border transaction tax advisory",
  "Withholding tax on payments to non-residents",
  "BEPS considerations and local implementation",
];

const outbound = [
  "Outbound business and investment structuring",
  "International tax planning and optimization",
  "Multi-tier holding structure advisory",
  "Cross-border acquisitions and disposals",
  "IP migration and intangible asset planning",
  "Foreign tax credit utilization",
  "Global minimum tax (Pillar Two) considerations",
];

export default function IntlTaxClient() {
  return (
    <>
      <PageHero
        heading="Tax Advice for\nCross-Border Business"
        description="Practical international tax advice for businesses investing, operating and expanding across borders, from India entry to global expansion."
      />

      <Section>
        <div className="grid gap-3 lg:grid-cols-2 lg:gap-5">
          <ListPanel
            heading="Entering India"
            intro="For foreign businesses and investors establishing an Indian presence or undertaking cross-border transactions with India."
            items={inbound}
            dark
          />
          <ListPanel
            heading="Expanding globally"
            intro="For Indian businesses investing, acquiring or establishing operations in overseas markets."
            items={outbound}
          />
        </div>
      </Section>

      <ServiceContact path="/services/international-tax" />

      <ServicePartners path="/services/international-tax" />

      <Faq path="/services/international-tax" />

      <ClosingCTA heading="Working across borders?" cta="Talk to our tax team" />
    </>
  );
}
