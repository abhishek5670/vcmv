import type { StaticImageData } from "next/image";
import monish from "@/public/team/portraits/monish.jpg";
import rakesh from "@/public/team/portraits/rakesh.jpg";
import vinay from "@/public/team/portraits/vinay.jpg";

export interface TeamMember {
  id: string;
  name: string;
  designation: string;
  focus: string;
  /** Original photo, used for search and share data */
  image: string;
  /** Web-sized portrait shown on the site */
  portrait: StaticImageData;
  phone: string;
  email: string;
  education: string[];
  icaiStatus: string;
  experience: string;
  previousExperience: string;
  areasOfExpertise: string[];
  industryExperience: string[];
  summary: string;
  shapeClass?: string;
}

export interface TeamPageContent {
  hero: {
    heading: string;
    description: string;
  };
  members: TeamMember[];
}

export const teamPageContent: TeamPageContent = {
  hero: {
    heading: "The partners you will work with.",
    description:
      "Our partners bring experience from established CA practices and corporate roles, with a focus on tax, assurance, litigation and advisory.",
  },
  members: [

    {
      id: "monish-gupta-d",
      name: "Monish Gupta D",
      designation: "Partner",
      focus: "GST & Assurance",
      image: "/team/monish.jpeg",
      portrait: monish,
      phone: "+91 99628 69428",
      email: "monish@vcmv.in",
      education: [
        "B.Com, University of Madras",
        "Fellow Member, Institute of Chartered Accountants of India (ICAI)",
      ],
      icaiStatus: "Fellow Member (FCA)",
      experience:
        "12+ years of experience in indirect tax advisory, GST litigation, assurance and audit services. Has advised entrepreneurs and worked on advisory matters with Central and State Government bodies.",
      previousExperience:
        "Partner at a reputed Chennai CA firm, heading Indirect Tax and Assurance practice",
      areasOfExpertise: [
        "GST Advisory & Compliance",
        "Indirect Tax Litigation",
        "Statutory Audit",
        "Assurance Services",
        "Supply Chain Tax Optimization",
        "Government Advisory",
      ],
      industryExperience: [],
      summary:
        "Monish advises businesses, entrepreneurs and government-linked entities on GST, indirect tax and assurance.",
    },
    {
      id: "vinay-kumar-jain",
      name: "Vinay Kumar Jain",
      designation: "Partner",
      focus: "Income Tax, Forensics & Investment Advisory",
      image: "/team/vinay.jpeg",
      portrait: vinay,
      phone: "+91 98842 72661",
      email: "vinay@vcmv.in",
      education: [
        "B.Com, University of Madras",
        "Fellow Member, Institute of Chartered Accountants of India (ICAI)",
        "Forensic Accounting and Fraud Detection (FAFD, ICAI)",
        "Certificate Course on Concurrent Audit of Banks (CCAB, ICAI)",
      ],
      icaiStatus: "Fellow Member (FCA)",
      experience:
        "12+ years of experience in income tax advisory, tax litigation, audit services and investment advisory. Works extensively with companies, entrepreneurs and government-linked projects.",
      previousExperience:
        "Partner heading Income Tax and Audit services at a reputed Chennai CA firm",
      areasOfExpertise: [
        "Income Tax Advisory",
        "Tax Litigation",
        "Forensic Accounting",
        "Statutory Audit",
        "Investment Advisory",
        "Finance & Fundraising",
        "Corporate Tax",
      ],
      industryExperience: [],
      summary:
        "Vinay advises companies, entrepreneurs and government-related projects on income tax, forensics, audit and investment matters.",
    },
    {
      id: "rakesh-kumar",
      name: "Rakesh Kumar",
      designation: "Partner",
      focus: "Audits & Risk Advisory",
      image: "/team/rakesh.jpeg",
      portrait: rakesh,
      phone: "+91 98414 55618",
      email: "rakesh@vcmv.in",
      education: [
        "B.Com, University of Madras",
        "Associate Member, Institute of Chartered Accountants of India (ICAI)",
      ],
      icaiStatus: "Associate Member (ACA)",
      experience:
        "Experience across statutory audit, forensic audit, internal audit, IFC documentation and testing, Ind AS financial statements preparation and business valuation.",
      previousExperience:
        "Deputy Manager at Royal Enfield in Forensics & Internal Audit; previously associated with R.G.N Price & Co.",
      areasOfExpertise: [
        "Statutory Audit",
        "Risk Advisory",
        "Forensic Audit",
        "Internal Audit",
        "IFC Documentation & Testing",
        "Ind AS Financial Statements",
        "Business Valuation",
        "Internal Controls Review",
      ],
      industryExperience: [
        "Manufacturing",
        "Stock Broking",
        "Trading",
        "Information Technology",
      ],
      summary:
        "Rakesh specialises in audits and risk advisory, and has worked in forensics and internal audit at Royal Enfield and earlier at R.G.N Price & Co.",
    },
  ],
};
