import PageHero from "@/components/PageHero";
import ClosingCTA from "@/components/ClosingCTA";
import Faq from "@/components/Faq";
import ServiceContact from "@/components/ServiceContact";
import ServicePartners from "@/components/ServicePartners";
import { CardGrid } from "@/components/service-blocks";

const entryModes = [
  {
    title: "Wholly Owned Subsidiary",
    description:
      "Full ownership and control for foreign entities looking to establish a significant, long-term business presence in India. Suitable for manufacturing, services and technology businesses.",
  },
  {
    title: "Joint Venture",
    description:
      "Structuring considerations for businesses partnering with Indian entities, covering equity structure, governance, tax efficiency and exit planning.",
  },
  {
    title: "Limited Liability Partnership (LLP)",
    description:
      "Guidance on establishing an LLP structure where appropriate, including eligibility, regulatory requirements, FDI compliance and tax considerations.",
  },
  {
    title: "Liaison Office",
    description:
      "Support for foreign businesses establishing a representative presence in India for market research and communication activities. Not permitted to undertake commercial operations.",
  },
  {
    title: "Branch Office",
    description:
      "Advisory around establishing and operating a branch in India, covering regulatory approvals, permitted activities, PE risks and tax obligations.",
  },
  {
    title: "Project Office",
    description:
      "Assistance for foreign entities executing specific projects in India, including project office setup, regulatory requirements, withholding tax and project completion formalities.",
  },
];

export default function IndiaEntryClient() {
  return (
    <>
      <PageHero
        heading="Foreign Company Incorporation &\nIndia Entry Advisory"
        description="We guide overseas enterprises through every stage of establishing an Indian presence, including entity incorporation, FDI regulations, RBI & FEMA requirements, and cross-border tax structuring."
      />

      <CardGrid heading="Six ways to enter India." items={entryModes} />

      <ServiceContact path="/services/india-entry" />

      <ServicePartners path="/services/india-entry" />

      <Faq path="/services/india-entry" />

      <ClosingCTA heading="Setting up in India?" cta="Plan your India entry" />
    </>
  );
}
