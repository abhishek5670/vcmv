import PageHero from "@/components/PageHero";
import ClosingCTA from "@/components/ClosingCTA";
import Faq from "@/components/Faq";
import ServiceContact from "@/components/ServiceContact";
import ServicePartners from "@/components/ServicePartners";
import Steps from "@/components/motion/Steps";

const steps = [
  {
    title: "Target / Buyer Search",
    description:
      "Identify, screen and evaluate suitable acquisition targets or prospective buyers aligned to strategic and financial objectives.",
  },
  {
    title: "Deal Advisory",
    description:
      "Support decision-making throughout the transaction, from initial evaluation and structuring through negotiation and documentation.",
  },
  {
    title: "Valuation",
    description:
      "Determine the financial value and commercial implications of the transaction using appropriate valuation methodologies.",
  },
  {
    title: "Due Diligence",
    description:
      "Identify financial, tax, regulatory and business considerations that could affect the transaction or its value.",
  },
  {
    title: "Implementation & Closing",
    description:
      "Support the transaction through execution, documentation review, regulatory filings and successful completion.",
  },
];

export default function MAClient() {
  return (
    <>
      <PageHero
        heading="From Opportunity\nto Transaction"
        description="The right transaction starts with the right target and requires disciplined execution from initial evaluation through closing. Our team provides focused support across the deal lifecycle."
      />

      <Steps heading="A structured approach to every transaction." steps={steps} />

      <ServiceContact path="/services/mergers-acquisitions" className="pt-3 md:pt-8" />

      <ServicePartners path="/services/mergers-acquisitions" />

      <Faq path="/services/mergers-acquisitions" />

      <ClosingCTA heading="Considering a deal?" cta="Discuss a transaction" />
    </>
  );
}
