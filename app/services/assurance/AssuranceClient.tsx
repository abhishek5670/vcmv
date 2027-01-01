import HeadingWords from "@/components/motion/HeadingWords";
import PageHero from "@/components/PageHero";
import ClosingCTA from "@/components/ClosingCTA";
import Faq from "@/components/Faq";
import ServiceContact from "@/components/ServiceContact";
import ServicePartners from "@/components/ServicePartners";
import { CardGrid, Chips, Section } from "@/components/service-blocks";

const primaryServices = [
  {
    title: "Statutory Audit",
    description:
      "Independent audit of financial statements with an approach grounded in understanding the business, its industry, and its risk profile. Our audit process is rigorous and transparent.",
  },
  {
    title: "Inventory Audit",
    description:
      "Independent physical verification, reconciliation, valuation assessment, and shrinkage review of inventory and stock across warehouses, retail outlets, and manufacturing sites.",
    href: "/services/inventory-audit",
  },
  {
    title: "Tax Audit",
    description:
      "Comprehensive support for reviewing tax-related financial information and applicable tax audit requirements under the Income Tax Act, to support complete and accurate disclosure.",
  },
  {
    title: "IFRS & Financial Reporting",
    description:
      "Support with IFRS transition, Ind AS adoption, accounting policy changes, and financial reporting requirements to ensure your financials meet applicable standards.",
  },
];

const internalAuditServices = [
  "Financial Transaction Audit",
  "Compliance Audit",
  "Internal Control Review",
  "IFC Documentation & Testing",
  "Fixed Asset Audit",
  "Stock Audit",
  "Payroll Audit",
  "Store Audit",
  "ROI Audit",
  "Business Process Review",
];

const additionalServices = [
  {
    title: "Forensic Audit",
    description:
      "Investigation and analysis of financial irregularities, suspected fraud or misconduct, with structured reporting and documentation.",
  },
  {
    title: "Business Valuation",
    description:
      "Independent valuation support for transactions, regulatory compliance, impairment testing and financial reporting.",
  },
  {
    title: "Business Projections",
    description:
      "Preparation and review of business projections and financial models for lending, investment or strategic purposes.",
  },
  {
    title: "Product Cost Analysis",
    description:
      "Detailed cost analysis and profitability review at product or business unit level.",
  },
  {
    title: "E-way Bill Support",
    description:
      "Assistance with e-way bill compliance, reconciliation and resolution of discrepancies.",
  },
];

export default function AssuranceClient() {
  return (
    <>
      <PageHero
        heading="Assurance That Builds Confidence"
        description="Independent, structured assurance services designed to strengthen financial reporting, internal controls and business processes."
      />

      <CardGrid heading="Audits we carry out." items={primaryServices} columns={2} />

      <Section tone="white">
        <div className="grid gap-8 px-2 sm:px-0 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
          <h2 className="max-w-[16ch] text-[clamp(2rem,4.2vw,3.25rem)]"><HeadingWords text="Risk-based internal audit across all business areas." /></h2>
          <Chips items={internalAuditServices} />
        </div>
      </Section>

      <CardGrid heading="Beyond the audit." items={additionalServices} />

      <ServiceContact path="/services/assurance" />

      <ServicePartners path="/services/assurance" />

      <Faq path="/services/assurance" />

      <ClosingCTA heading="Planning an audit?" cta="Discuss your audit" />
    </>
  );
}
