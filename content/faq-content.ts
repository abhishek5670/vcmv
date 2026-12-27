// Questions and answers shown on the service and contact pages, and repeated in
// their structured data and in llms-full.txt. Rates, section numbers, form numbers
// and deadlines are left out on purpose: they change, and these answers should not.

export interface Faq {
  question: string;
  answer: string;
}

export const faqs: Record<string, Faq[]> = {
  "/services/direct-tax": [
    {
      question: "What does V C M V's direct tax service cover?",
      answer:
        "Corporate tax planning, advance tax, tax advice on transactions, TDS compliance and income-tax return filing. We also help with lower or nil deduction certificates and with certification for payments made abroad.",
    },
    {
      question: "When should a company take tax advice on a transaction?",
      answer:
        "Before the terms are agreed. The structure, the valuation and any tax to be withheld are far easier to settle before signing than afterwards.",
    },
    {
      question: "Can you help if we receive an income tax notice?",
      answer:
        "Yes. We review the notice, prepare the reply and represent you, from assessment through the appeal stages if the matter goes further.",
    },
  ],
  "/services/international-tax": [
    {
      question: "Does a foreign company need tax advice before doing business in India?",
      answer:
        "Usually, yes. Selling to India, hiring here or sending staff here can create a taxable presence, known as a permanent establishment. Whether it does depends on the facts and on the tax treaty with your country.",
    },
    {
      question: "What is a DTAA?",
      answer:
        "A double taxation avoidance agreement is a treaty between two countries. It decides which country may tax an item of income, and gives relief where both of them do.",
    },
    {
      question: "Do you advise Indian businesses expanding abroad?",
      answer:
        "Yes. We advise on outbound investment structures, holding companies, cross-border acquisitions, foreign tax credit and the global minimum tax.",
    },
  ],
  "/services/transfer-pricing": [
    {
      question: "What is transfer pricing?",
      answer:
        "It is the pricing of transactions between related companies, such as a parent and its subsidiary. Tax law expects those prices to match what unrelated parties would have agreed, known as the arm's length price.",
    },
    {
      question: "What transfer pricing documentation does a company need?",
      answer:
        "It depends on the size and type of the transactions. It usually includes a functional analysis, a benchmarking study and an accountant's report. Larger groups may also need a master file and country-by-country reporting.",
    },
    {
      question: "Do you represent companies in transfer pricing disputes?",
      answer:
        "Yes. We represent clients before the Transfer Pricing Officer, and support advance pricing agreements and mutual agreement procedure filings.",
    },
  ],
  "/services/gst-indirect-tax": [
    {
      question: "What GST services does V C M V provide in Chennai?",
      answer:
        "GST advice, registration, periodic compliance, refunds, and representation in disputes and appeals. We also advise on customs and foreign trade policy.",
    },
    {
      question: "Can you help with GST refunds?",
      answer:
        "Yes. We check eligibility, reconcile the records behind the claim, file it and respond to questions from the department.",
    },
    {
      question: "What is SVB registration?",
      answer:
        "The Special Valuation Branch of Indian Customs examines import prices when the buyer and the seller are related. We prepare the submission and represent the importer.",
    },
  ],
  "/services/litigation": [
    {
      question: "Which stages of a tax dispute do you handle?",
      answer:
        "All of them: the Assessing Officer, the Commissioner (Appeals), the Dispute Resolution Panel and the Income Tax Appellate Tribunal. For High Court matters we work with senior counsel.",
    },
    {
      question: "Which taxes do you litigate?",
      answer: "Income tax, GST, customs, central excise and service tax.",
    },
    {
      question: "What should we do first when a tax notice arrives?",
      answer:
        "Note the reply date and send us the notice with the related returns and records as soon as you can. Early review leaves time to gather evidence before the reply is due.",
    },
  ],
  "/services/expatriates": [
    {
      question: "What tax help do expatriates working in India need?",
      answer:
        "Usually a PAN, salary tax calculations, an Indian income-tax return and support with exit formalities. We also help with FRRO registration and visa documents where they apply.",
    },
    {
      question: "Can the employer engage you for its whole assignment programme?",
      answer:
        "Yes. We support employers with secondment structure, permanent establishment risk, withholding and tax equalisation across their assignees.",
    },
    {
      question: "What is tax equalisation?",
      answer:
        "It is an employer policy under which an assignee pays about the same tax as they would have paid at home. The employer bears the difference in the host country.",
    },
  ],
  "/services/assurance": [
    {
      question: "What types of audit does V C M V carry out?",
      answer:
        "Statutory audit, tax audit, internal audit, inventory audit and forensic audit. We also support IFRS and Ind AS reporting and the testing of internal financial controls.",
    },
    {
      question: "What is the difference between a statutory audit and an internal audit?",
      answer:
        "A statutory audit is required by law and gives an independent opinion on the financial statements. An internal audit is done for management, and checks how well controls and processes work through the year.",
    },
    {
      question: "Which areas can an internal audit look at?",
      answer:
        "Financial transactions, compliance, fixed assets, stock, payroll, stores, return on investment and business processes. We set the scope by risk, so effort goes where a problem would cost most.",
    },
  ],
  "/services/forensic-audit": [
    {
      question: "What is a forensic audit?",
      answer:
        "It is an investigation of financial records to find out whether fraud, diversion of funds or misconduct took place, how it happened and how much was involved. The findings are documented so they can support legal action.",
    },
    {
      question: "How is a forensic audit different from a statutory audit?",
      answer:
        "A statutory audit gives an opinion on the financial statements as a whole. A forensic audit starts from a specific suspicion or question and follows the evidence behind it.",
    },
    {
      question: "Who asks for a forensic audit?",
      answer:
        "Company boards, lenders, investors and insolvency professionals. It is often used for suspected fraud, loan accounts under stress and transactions reviewed during insolvency.",
    },
  ],
  "/services/inventory-audit": [
    {
      question: "What does a stock audit include?",
      answer:
        "A physical count at your sites, reconciliation with your ERP or books, a review of valuation, analysis of shrinkage and slow-moving stock, and a review of warehouse controls.",
    },
    {
      question: "Do you carry out stock audits for banks?",
      answer: "Yes. We carry out stock audits for banks and consortium lenders, as well as for the business itself.",
    },
    {
      question: "What do we receive at the end of a stock audit?",
      answer:
        "Count sheets and a summary, a report of differences between books and physical stock, a valuation note, shrinkage figures and a management letter with recommendations.",
    },
  ],
  "/services/india-entry": [
    {
      question: "How can a foreign company set up in India?",
      answer:
        "The usual routes are a wholly owned subsidiary, a joint venture, an LLP, a liaison office, a branch office or a project office. The right one depends on what you plan to do in India, for how long, and the foreign investment rules for your sector.",
    },
    {
      question: "What is the difference between a liaison office and a branch office?",
      answer:
        "A liaison office may only represent its parent, for example through market research and communication, and may not do business. A branch office may carry out the activities it is permitted to and earn income from them.",
    },
    {
      question: "Do you stay involved after incorporation?",
      answer:
        "Yes. We can continue with tax registrations, RBI and FEMA reporting, accounts, audit and tax filings.",
    },
  ],
  "/services/ipo-advisory": [
    {
      question: "What is the difference between an SME IPO and a Mainboard IPO?",
      answer:
        "An SME IPO lists on a platform for smaller companies, BSE SME or NSE Emerge. A Mainboard IPO lists on the main exchange and has higher eligibility requirements.",
    },
    {
      question: "How early should a company prepare for an IPO?",
      answer:
        "Well before you choose a listing date. Restating past accounts, closing compliance gaps and setting up governance all take time, and they decide how smoothly the offer document goes.",
    },
    {
      question: "What is a DRHP?",
      answer:
        "A draft red herring prospectus is the draft offer document a company files before its IPO. It describes the business, its finances, its risks and how the money raised will be used.",
    },
  ],
  "/services/valuation": [
    {
      question: "When does a business need a valuation?",
      answer:
        "When shares are issued or transferred, before a merger or acquisition, for employee stock options, for financial reporting, and when a regulator or tax rule asks for one.",
    },
    {
      question: "How is a business valued?",
      answer:
        "By its expected income, by comparison with similar companies or deals, or by its assets. The method depends on the purpose, the business and the rules that apply.",
    },
    {
      question: "Who has to sign the valuation report?",
      answer:
        "It depends on the purpose. Some rules require a particular category of professional, such as a registered valuer or a merchant banker. We confirm this with you before work starts.",
    },
  ],
  "/services/mergers-acquisitions": [
    {
      question: "Do you work with buyers or sellers?",
      answer:
        "Both. We search for targets or buyers, support the negotiation, value the business, carry out due diligence and help through to closing.",
    },
    {
      question: "What does due diligence check?",
      answer:
        "The financial, tax, regulatory and business matters that could change the price or stop the deal. Typical examples are undisclosed liabilities, tax exposure and weak working capital.",
    },
    {
      question: "When should an accountant join a deal?",
      answer:
        "At the start. The structure affects tax, valuation and approvals, and changing it late costs time and bargaining power.",
    },
  ],
  "/contact": [
    {
      question: "Where is the V C M V office?",
      answer:
        "Willingdon Crescent, 4th Floor, No. 6/2, Dr. S.S. Badrinath Road, Thousand Lights West, Nungambakkam, Chennai, Tamil Nadu 600 006.",
    },
    {
      question: "What are the office hours?",
      answer: "Monday to Friday, 9:30 am to 6:30 pm. Saturday is by appointment.",
    },
    {
      question: "Which partner should I speak to?",
      answer:
        "Monish Gupta D for GST and assurance, Vinay Kumar Jain for income tax, forensics and investment advisory, and Rakesh Kumar for audits and risk advisory. If you are not sure, call +91 99628 69428 and we will direct you.",
    },
    {
      question: "Do you work with companies outside India?",
      answer:
        "Yes. We advise foreign companies on entering India, international tax, transfer pricing and employees on assignment here.",
    },
  ],
};
