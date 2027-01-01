import HeadingWords from "@/components/motion/HeadingWords";
import PageHero from "@/components/PageHero";
import ClosingCTA from "@/components/ClosingCTA";
import Faq from "@/components/Faq";
import ServiceContact from "@/components/ServiceContact";
import ServicePartners from "@/components/ServicePartners";
import { CardGrid, Chips, ListPanel, Section } from "@/components/service-blocks";

const scopeItems = [
  {
    title: "Physical Stock Verification",
    description:
      "On-site physical count and verification of inventory across warehouses, retail outlets, manufacturing floors and storage sites. We design count procedures customised to your business.",
  },
  {
    title: "Book vs Physical Reconciliation",
    description:
      "Systematic reconciliation of physical count results against your ERP / accounting records to identify discrepancies, variances, and root causes.",
  },
  {
    title: "Valuation Review",
    description:
      "Assessment of inventory valuation methodology (FIFO, weighted average, NRV) to confirm consistency with applicable accounting standards (Ind AS / ICAI).",
  },
  {
    title: "Shrinkage & Pilferage Analysis",
    description:
      "Quantification and analysis of inventory shrinkage, spoilage, and pilferage patterns, with recommendations to improve controls and reduce losses.",
  },
  {
    title: "Slow-Moving & Obsolete Inventory",
    description:
      "Identification and classification of slow-moving, non-moving and obsolete stock, with provisioning recommendations and disposal advisory.",
  },
  {
    title: "Process & Controls Review",
    description:
      "Review of warehousing, receiving, dispatch, cycle-count, and stocktaking processes to identify weaknesses and recommend process improvements.",
  },
];

const sectors = [
  "Retail & E-commerce",
  "Manufacturing",
  "Pharmaceuticals",
  "FMCG & Consumer Goods",
  "Automotive & Ancillaries",
  "Textiles & Apparel",
  "Construction & Real Estate",
  "Trading Companies",
  "Food & Beverage",
  "Logistics & Warehousing",
];

const deliverables = [
  "Detailed stock count sheets and count summary",
  "Book vs physical variance report",
  "Valuation assessment note",
  "Shrinkage and loss quantification",
  "Management letter with observations and recommendations",
  "Internal control gap assessment",
];

export default function InventoryAuditClient() {
  return (
    <>
      <PageHero
        heading={"Stock Audit &\nInventory Verification Services"}
        description="Independent, systematic verification of your stock and inventory, from on-site physical count and bank consortium audits to ERP reconciliation, valuation review and process controls."
      />

      <CardGrid heading="What our inventory audit covers." items={scopeItems} />

      <Section tone="white">
        <div className="grid gap-9 lg:grid-cols-2 lg:gap-16">
          <div className="px-2 sm:px-0">
            <h2 className="text-[clamp(1.8rem,3.4vw,2.75rem)]"><HeadingWords text="Sectors we serve" /></h2>
            <div className="mt-8">
              <Chips items={sectors} />
            </div>
          </div>
          <ListPanel heading="What you receive" items={deliverables} dark />
        </div>
      </Section>

      <ServiceContact path="/services/inventory-audit" />

      <ServicePartners path="/services/inventory-audit" />

      <Faq path="/services/inventory-audit" />

      <ClosingCTA
        heading="Need a stock audit?"
        body="We can plan an inventory audit programme around your industry, scale and requirements."
        cta="Get in touch"
      />
    </>
  );
}
