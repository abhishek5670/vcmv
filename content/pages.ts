// Every indexable page, once. Breadcrumbs, structured data, share images,
// the sitemap and llms.txt all read from here, so they cannot disagree.

export interface PageInfo {
  /** Short name, used in breadcrumbs */
  label: string;
  parent?: string;
  /** Share image: headline, supporting line, and photo in /assets/og */
  share: { title: string; line: string; photo: string };
  /** schema.org page type */
  type?: "AboutPage" | "ContactPage" | "CollectionPage" | "ProfilePage";
}

const service = (label: string, line: string, photo: string, title = label): PageInfo => ({
  label,
  parent: "/services",
  share: { title, line, photo },
});

const legal = (label: string): PageInfo => ({
  label,
  share: { title: label, line: "V C M V & Associates LLP", photo: "interior" },
});

const partner = (label: string, line: string, photo: string): PageInfo => ({
  label,
  parent: "/team",
  type: "ProfilePage",
  share: { title: label, line, photo },
});

export const pages: Record<string, PageInfo> = {
  "/": {
    label: "Home",
    share: {
      title: "Chartered Accountants in Chennai",
      line: "Partner-led tax, audit and advisory",
      photo: "team",
    },
  },
  "/about": {
    label: "About",
    type: "AboutPage",
    share: { title: "About the firm", line: "Tax, audit and advisory specialists in one firm", photo: "festival" },
  },
  "/services": {
    label: "Services",
    type: "CollectionPage",
    share: { title: "Thirteen services, three practices", line: "Tax, audit and assurance, deals and growth", photo: "desk" },
  },
  "/services/direct-tax": service("Direct Tax", "Planning, TDS, returns and transaction tax", "desk"),
  "/services/international-tax": service("International Tax", "For business into and out of India", "towers"),
  "/services/transfer-pricing": service("Transfer Pricing", "Documentation, benchmarking and disputes", "skyline"),
  "/services/gst-indirect-tax": service("GST & Indirect Tax", "Advice, compliance, refunds and appeals", "pen"),
  "/services/litigation": service("Tax Litigation", "Representation from assessment to appeal", "suit"),
  "/services/expatriates": service("Taxation of Expatriates", "Support from arrival in India to exit", "interior"),
  "/services/assurance": service("Audit & Assurance", "Statutory, tax and internal audits", "pen"),
  "/services/forensic-audit": service("Forensic Audit", "Fraud investigation and fund tracing", "desk"),
  "/services/inventory-audit": service("Stock Audit", "Physical counts, reconciliation and valuation", "warehouse"),
  "/services/india-entry": service("India Entry", "Incorporation, FDI, RBI and FEMA compliance", "interior", "Setting up a company in India"),
  "/services/ipo-advisory": service("IPO Advisory", "SME and Mainboard listing readiness", "towers"),
  "/services/valuation": service("Business Valuation", "For deals, regulators and reporting", "skyline"),
  "/services/mergers-acquisitions": service("Mergers & Acquisitions", "From target search to closing", "hands"),
  "/team": {
    label: "Team",
    type: "CollectionPage",
    share: { title: "The partners you will work with", line: "Tax, GST, audit and forensic advisory", photo: "team" },
  },
  "/team/monish-gupta-d": partner("Monish Gupta D", "Partner, GST & Assurance", "monish"),
  "/team/vinay-kumar-jain": partner("Vinay Kumar Jain", "Partner, Income Tax, Forensics & Investment Advisory", "vinay"),
  "/team/rakesh-kumar": partner("Rakesh Kumar", "Partner, Audits & Risk Advisory", "rakesh"),
  "/insights": {
    label: "Insights",
    type: "CollectionPage",
    share: { title: "Tax and regulatory insights", line: "Notes from the V C M V team", photo: "pen" },
  },
  "/gallery": {
    label: "Gallery",
    type: "CollectionPage",
    share: { title: "Life at V C M V", line: "Our team and office in Nungambakkam", photo: "onam" },
  },
  "/contact": {
    label: "Contact",
    type: "ContactPage",
    share: { title: "Talk to a partner", line: "+91 99628 69428, Nungambakkam, Chennai", photo: "office" },
  },
  "/privacy-policy": legal("Privacy Policy"),
  "/terms-of-use": legal("Terms of Use"),
  "/disclaimer": legal("Disclaimer"),
};

/** Home first, the page itself last. */
export function breadcrumbs(path: string) {
  const trail: { name: string; path: string }[] = [];
  for (let at: string | undefined = path; at && at !== "/"; at = pages[at]?.parent) {
    if (!pages[at]) break;
    trail.unshift({ name: pages[at].label, path: at });
  }
  return [{ name: pages["/"].label, path: "/" }, ...trail];
}

/** "/services/direct-tax" → "/og/services-direct-tax.jpg" */
export const shareImageName = (path: string) =>
  `${path === "/" ? "home" : path.slice(1).replaceAll("/", "-")}.jpg`;
