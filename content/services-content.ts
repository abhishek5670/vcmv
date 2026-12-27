// Services overview content

export const servicesOverviewContent = {
  hero: {
    heading: "Specialized expertise\nfor every stage of business.",
    description:
      "From compliance and taxation to transactions, disputes and strategic advisory, our services are designed around the specific needs of businesses and their stakeholders.",
  },
  services: [
    {
      id: "forensic-audit",
      icon: "Search",
      title: "Forensic Audit & Investigation Services",
      description:
        "In-depth forensic accounting, fraud investigations, fund diversion detection, IBC Section 43/45/50/66 audits, and dispute advisory.",
      href: "/services/forensic-audit",
    },
    {
      id: "inventory-audit",
      icon: "Boxes",
      title: "Stock Audit & Inventory Verification Services",
      description:
        "Independent physical stock counts, bank consortium audits, ERP reconciliation, valuation assessment, and shrinkage analysis.",
      href: "/services/inventory-audit",
    },
    {
      id: "ipo-advisory",
      icon: "Landmark",
      title: "IPO Advisory & Capital Market Services",
      description:
        "Comprehensive SME and Mainboard IPO readiness, restatement of financial statements, DRHP assistance, and capital market structuring.",
      href: "/services/ipo-advisory",
    },
    {
      id: "india-entry",
      icon: "Building2",
      title: "Foreign Company Incorporation & India Entry Advisory",
      description:
        "End-to-end entity incorporation, FDI regulations, RBI/FEMA compliance, wholly owned subsidiary setup, and cross-border structuring.",
      href: "/services/india-entry",
    },
    {
      id: "direct-tax",
      icon: "Scale",
      title: "Direct Tax",
      description:
        "Corporate tax planning, transaction advisory, withholding compliance and return filing under India's direct tax laws.",
      href: "/services/direct-tax",
    },
    {
      id: "international-tax",
      icon: "Globe",
      title: "International Tax",
      description:
        "Cross-border tax structuring and advisory for businesses entering India or expanding globally across multiple jurisdictions.",
      href: "/services/international-tax",
    },
    {
      id: "transfer-pricing",
      icon: "BarChart3",
      title: "Transfer Pricing",
      description:
        "End-to-end transfer pricing compliance, benchmarking, documentation and controversy management for inter-company transactions.",
      href: "/services/transfer-pricing",
    },
    {
      id: "gst",
      icon: "Receipt",
      title: "GST & Indirect Tax",
      description:
        "Advisory, compliance, refunds and litigation across GST, customs and indirect tax, aligned to your supply chain and business model.",
      href: "/services/gst-indirect-tax",
    },
    {
      id: "assurance",
      icon: "ShieldCheck",
      title: "Audit & Assurance",
      description:
        "Statutory, tax, internal and IFC audit services designed to strengthen financial reporting and build stakeholder confidence.",
      href: "/services/assurance",
    },
    {
      id: "litigation",
      icon: "Gavel",
      title: "Tax Litigation",
      description:
        "Technical representation and dispute resolution across income tax, GST, customs and service tax forums and appellate authorities.",
      href: "/services/litigation",
    },
    {
      id: "valuation",
      icon: "TrendingUp",
      title: "Business Valuation",
      description:
        "Independent, purpose-driven valuation for transactions, regulatory requirements, financial reporting and strategic decisions.",
      href: "/services/valuation",
    },
    {
      id: "ma",
      icon: "Handshake",
      title: "Mergers & Acquisitions",
      description:
        "Target identification, deal advisory, due diligence, valuation and transaction support through execution and closing.",
      href: "/services/mergers-acquisitions",
    },
    {
      id: "expatriates",
      icon: "Users",
      title: "Taxation of Expatriates",
      description:
        "Tax and regulatory support for expatriates and businesses managing international employee assignments in India.",
      href: "/services/expatriates",
    },
  ],
};

type ServiceLink = { label: string; href: string };

/** The thirteen services sorted into three practices. Used on the home and services pages. */
export const serviceGroups: {
  id: string;
  title: string;
  intro: string;
  /** `short` is the name shown on phones, where every service has to fit at once. */
  services: (ServiceLink & { short: string })[];
}[] = [
  {
    id: "tax",
    title: "Tax",
    intro: "Planning, filing and representation, in India and across borders.",
    services: [
      { label: "Direct Tax", short: "Direct", href: "/services/direct-tax" },
      { label: "International Tax", short: "International", href: "/services/international-tax" },
      { label: "Transfer Pricing", short: "Transfer Pricing", href: "/services/transfer-pricing" },
      { label: "GST & Indirect Tax", short: "GST", href: "/services/gst-indirect-tax" },
      { label: "Tax Litigation", short: "Litigation", href: "/services/litigation" },
      { label: "Taxation of Expatriates", short: "Expatriates", href: "/services/expatriates" },
    ],
  },
  {
    id: "audit",
    title: "Audit & Assurance",
    intro: "Independent checks on your accounts, stock and controls.",
    services: [
      { label: "Audit & Assurance", short: "Assurance", href: "/services/assurance" },
      { label: "Forensic Audit & Investigations", short: "Forensic Audit", href: "/services/forensic-audit" },
      { label: "Stock Audit & Inventory Verification", short: "Stock Audit", href: "/services/inventory-audit" },
    ],
  },
  {
    id: "transactions",
    title: "Deals & Growth",
    intro: "Support for setting up, raising capital, buying and selling.",
    services: [
      { label: "India Entry & Incorporation", short: "India Entry", href: "/services/india-entry" },
      { label: "IPO Advisory & Capital Markets", short: "IPO", href: "/services/ipo-advisory" },
      { label: "Business Valuation", short: "Valuation", href: "/services/valuation" },
      { label: "Mergers & Acquisitions", short: "M&A", href: "/services/mergers-acquisitions" },
    ],
  },
];
