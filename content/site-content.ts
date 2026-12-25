// VCMV site content — single source of truth for all copy
import type { StaticImageData } from "next/image";
import teamPhoto from "@/public/life/garden-outing.jpg";
import deskPapers from "@/public/stock/desk-papers.jpg";
import towers from "@/public/stock/towers.jpg";
import warehouse from "@/public/stock/warehouse.jpg";

export const navItems = [
  { name: "About", link: "/about" },
  { name: "Services", link: "/services" },
  { name: "Team", link: "/team" },
  { name: "Insights", link: "/insights" },
  { name: "Gallery", link: "/gallery" },
  { name: "Contact", link: "/contact" },
];

export const heroContent = {
  cta: "Talk to a partner",
  secondaryCta: "Explore services",
};

/** The four parts of the home page opening. Ids after the first match serviceGroups. */
export const heroSlides: {
  id: string;
  tab: string;
  note: string;
  heading: string;
  body: string;
  image: StaticImageData;
  alt: string;
  focus?: string;
}[] = [
  {
    id: "firm",
    tab: "The firm",
    note: "Three partners, one team",
    heading: "Partner-led tax, audit and advisory in Chennai.",
    body: "V C M V & Associates LLP is a firm of Chartered Accountants. We help businesses with tax, GST, audits and transactions, and with disputes when they come up.",
    image: teamPhoto,
    alt: "The V C M V team standing together on a garden lawn",
    focus: "50% 45%",
  },
  {
    id: "tax",
    tab: "Tax",
    note: "Direct, international and GST",
    heading: "Tax planned early and defended when it matters.",
    body: "Planning, filing and compliance through the year, and representation before the tax authorities if a notice arrives.",
    image: deskPapers,
    alt: "Two people working through figures on paper beside open laptops",
    focus: "60% 50%",
  },
  {
    id: "audit",
    tab: "Audit",
    note: "Statutory, forensic and stock",
    heading: "Audits that check the stock as well as the books.",
    body: "Statutory, internal and forensic audits, with physical stock counts at your warehouses, stores and factories.",
    image: warehouse,
    alt: "Aisle between high shelves of stock in a warehouse",
    focus: "50% 60%",
  },
  {
    id: "transactions",
    tab: "Deals",
    note: "India entry, IPO and M&A",
    heading: "One team for market entry, IPOs and acquisitions.",
    body: "Setting up in India, preparing to list, valuing a business, or buying and selling one.",
    image: towers,
    alt: "Office towers seen from street level",
    focus: "45% 50%",
  },
];

export const aboutContent = {
  statement:
    "We bring tax, assurance and advisory specialists together in one firm, so your business gets one clear answer instead of three.",
  body: "The partners work across Direct Tax, International Tax, Transfer Pricing, GST, Assurance and Business Advisory.",
  cta: "About the firm",
  stats: [
    { value: "3", label: "Partners" },
    { value: "25+", label: "Years of combined experience" },
    { value: "100+", label: "Clients served" },
    { value: "13", label: "Practice areas" },
  ],
};

export const whyVCMV = {
  heading: "What you can expect from us.",
  pillars: [
    {
      id: "expertise",
      label: "Expertise",
      copy: "Over 25 years of combined experience across tax, assurance and advisory.",
    },
    {
      id: "integrity",
      label: "Integrity",
      copy: "Honest advice, even when it is not what you hoped to hear. We stay independent and objective.",
    },
    {
      id: "practical-thinking",
      label: "Practical Thinking",
      copy: "Recommendations you can act on, shaped by how your business actually runs.",
    },
    {
      id: "client-value",
      label: "Client Value",
      copy: "We judge our work by the difference it makes to your business.",
    },
  ],
};

export const closingCTA = {
  heading: "Have a question about tax or audit?",
  body: "Talk to our team about your tax, advisory or business requirements.",
  cta: "Start a conversation",
};
