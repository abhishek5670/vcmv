// VCMV site content — single source of truth for all copy
import type { StaticImageData } from "next/image";
import teamPhoto from "@/public/gallery/IMG-20251108-WA0227~2.jpg";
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
};

/** The four files of the home page opening, each with a photo that fills the screen. */
export const heroSlides: {
  id: string;
  tab: string;
  note: string;
  heading: string;
  body: string;
  link: { label: string; href: string };
  image: StaticImageData;
  alt: string;
  /** Part of the photo to keep in view when it is cropped */
  focus: string;
}[] = [
  {
    id: "firm",
    tab: "Firm",
    note: "Three partners, one team",
    heading: "Partner-led tax, audit and advisory in Chennai.",
    body: "A firm of Chartered Accountants helping businesses with tax, GST, audits, deals and disputes.",
    link: { label: "Meet the partners", href: "/team" },
    image: teamPhoto,
    alt: "The V C M V team in matching maroon shirts, standing on a lawn in front of palm trees",
    focus: "48% 30%",
  },
  {
    id: "tax",
    tab: "Tax",
    note: "Direct, international and GST",
    heading: "Tax planned early and defended when it matters.",
    body: "Planning and filing through the year, and representation if a notice arrives.",
    link: { label: "Tax services", href: "/services#group-tax" },
    image: deskPapers,
    alt: "Two people working through figures on paper beside open laptops",
    focus: "62% 50%",
  },
  {
    id: "audit",
    tab: "Audit",
    note: "Statutory, forensic and stock",
    heading: "Audits that check the stock as well as the books.",
    body: "Statutory, internal and forensic audits, with physical stock counts on site.",
    link: { label: "Audit services", href: "/services#group-audit" },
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
    link: { label: "Deal services", href: "/services#group-transactions" },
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
  cta: "Send an enquiry",
};

/** What visitors ask about, and the partner who handles it. Used by the contact panel and the contact page. */
export const contactTopics = [
  { label: "Income tax", service: "Direct Tax", partner: "vinay-kumar-jain", hint: "Filing, planning, refunds", example: "I sold a flat this year and want to know the tax." },
  { label: "GST", service: "GST & Indirect Tax", partner: "monish-gupta-d", hint: "Filing, refunds, questions", example: "My GST refund has been pending for three months." },
  { label: "Audit", service: "Audit & Assurance", partner: "rakesh-kumar", hint: "Company, tax or stock audit", example: "My company needs its yearly audit done." },
  { label: "Tax notice", service: "Tax Litigation", partner: "vinay-kumar-jain", hint: "A letter from the tax office", example: "I got a letter from the tax office and must reply by Friday." },
  { label: "Valuation", service: "Business Valuation", partner: "rakesh-kumar", hint: "What a business is worth", example: "I want to sell part of my business and need its value." },
  { label: "India entry", service: "India Entry", partner: "monish-gupta-d", hint: "Start a company in India", example: "We are a company in Singapore and want to open an office in India." },
  { label: "I am not sure", service: "Not sure", partner: "monish-gupta-d", hint: "Tell us what happened and we will guide you", example: "I am not sure what I need. Please call me." },
];
