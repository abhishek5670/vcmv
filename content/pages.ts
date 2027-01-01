// Every indexable page, once. Breadcrumbs, structured data, share images,
// the sitemaps and llms.txt all read from here, so they cannot disagree.

// The date the content last changed, not the build date: search engines stop
// trusting "last modified" when it moves on every deploy. Update it with the copy.
export const LAST_UPDATED = "2027-01-01";

export interface ShareInfo {
  title: string;
  line: string;
  /** Photo in /assets/og */
  photo: string;
}

export interface PageInfo {
  /** Short name, used in breadcrumbs */
  label: string;
  parent?: string;
  /** The page's own share image. Pages without one use `commonShare`. */
  share?: ShareInfo;
  /** schema.org page type */
  type?: "AboutPage" | "ContactPage" | "CollectionPage" | "ProfilePage";
}

/** Link preview for every page that has no image of its own. */
export const commonShare: ShareInfo = {
  title: "Chartered Accountants in Chennai",
  line: "Partner-led tax, audit and advisory",
  photo: "team",
};

const service = (label: string, line: string, photo: string, title = label): PageInfo => ({
  label,
  parent: "/services",
  share: { title, line, photo },
});

const partner = (label: string, focus: string, photo: string): PageInfo => ({
  label,
  parent: "/team",
  type: "ProfilePage",
  share: { title: label, line: `Chartered Accountant, Chennai\n${focus}`, photo },
});

export const pages: Record<string, PageInfo> = {
  "/": { label: "Home" },
  "/about": {
    label: "About",
    type: "AboutPage",
    share: { title: "About the firm", line: "Tax, audit and advisory specialists in one firm", photo: "festival" },
  },
  "/services": {
    label: "Services",
    type: "CollectionPage",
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
  },
  "/team/monish-gupta-d": partner("Monish Gupta D", "GST & Assurance", "monish"),
  "/team/vinay-kumar-jain": partner("Vinay Kumar Jain", "Income Tax, Forensics & Investment Advisory", "vinay"),
  "/team/rakesh-kumar": partner("Rakesh Kumar", "Audits & Risk Advisory", "rakesh"),
  "/insights": {
    label: "Insights",
    type: "CollectionPage",
  },
  "/gallery": {
    label: "Gallery",
    type: "CollectionPage",
  },
  "/contact": {
    label: "Contact",
    type: "ContactPage",
  },
  "/privacy-policy": { label: "Privacy Policy" },
  "/terms-of-use": { label: "Terms of Use" },
  "/disclaimer": { label: "Disclaimer" },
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

/** "/services/direct-tax" → "services-direct-tax.jpg"; pages without their own image → "home.jpg" */
export const shareImageName = (path: string) =>
  pages[path].share ? `${path.slice(1).replaceAll("/", "-")}.jpg` : "home.jpg";
