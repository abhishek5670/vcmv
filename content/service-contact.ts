// Contact strip and "what happens next" on each service page.
// `topic` must match a `service` in contactTopics: it opens the contact form with that topic chosen.

export interface ServiceContact {
  question: string;
  topic?: string;
  /** Papers that help the first call. */
  ready: string[];
}

export const serviceContact: Record<string, ServiceContact> = {
  "/services/direct-tax": {
    question: "Have a question about your income tax?",
    topic: "Direct Tax",
    ready: ["Your last income-tax return", "Any notice or letter from the tax office", "Details of the sale, payment or income you are asking about"],
  },
  "/services/international-tax": {
    question: "Earning or investing across borders?",
    ready: ["The countries involved", "The contract or a short note on the transaction", "Any tax already paid or withheld"],
  },
  "/services/transfer-pricing": {
    question: "Dealing with a related company abroad?",
    ready: ["A list of transactions with related companies", "Your agreements with them", "Last year's transfer pricing report, if there is one"],
  },
  "/services/gst-indirect-tax": {
    question: "Stuck on a GST return, refund or notice?",
    topic: "GST & Indirect Tax",
    ready: ["Your GST number", "Your recent GST returns", "Any notice or refund application"],
  },
  "/services/litigation": {
    question: "Received a tax notice?",
    topic: "Tax Litigation",
    ready: ["The notice, and the date you must reply by", "The return it refers to", "Any reply already sent"],
  },
  "/services/expatriates": {
    question: "Moving to India, or sending staff here?",
    ready: ["Arrival and departure dates", "The employment or secondment letter", "Salary details in both countries"],
  },
  "/services/assurance": {
    question: "Need an audit done this year?",
    topic: "Audit & Assurance",
    ready: ["Your last audited accounts", "Your type of business and yearly turnover", "The date you need the report by"],
  },
  "/services/forensic-audit": {
    question: "Something in the accounts does not add up?",
    topic: "Audit & Assurance",
    ready: ["A short note on what worries you", "The period and people or accounts involved", "Who asked for the audit, such as the board or a lender"],
  },
  "/services/inventory-audit": {
    question: "Need your stock counted and checked?",
    topic: "Audit & Assurance",
    ready: ["The number of sites and where they are", "Your latest stock list", "The bank's letter, if a bank asked for the audit"],
  },
  "/services/india-entry": {
    question: "Planning to open in India?",
    topic: "India Entry",
    ready: ["The country your company is in", "What you plan to do in India", "When you would like to start"],
  },
  "/services/ipo-advisory": {
    question: "Thinking about an IPO?",
    ready: ["Your audited accounts for the last three years", "Your current shareholders", "When you hope to list"],
  },
  "/services/valuation": {
    question: "Need to know what your business is worth?",
    topic: "Business Valuation",
    ready: ["Why you need the valuation", "Your recent financial statements", "Forecasts, if you have them"],
  },
  "/services/mergers-acquisitions": {
    question: "Buying or selling a business?",
    ready: ["A short note on the deal", "Recent financial statements", "Any term sheet or letter of intent"],
  },
};

export const nextSteps = [
  { title: "Tell us what happened", text: "Call, or send a short message. You do not need to know the technical words." },
  { title: "Speak to a partner", text: "A partner asks a few questions and tells you whether and how we can help." },
  { title: "You decide", text: "We put the work in writing. Nothing starts until you agree." },
];
