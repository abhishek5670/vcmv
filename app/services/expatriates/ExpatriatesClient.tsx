import PageHero from "@/components/PageHero";
import ClosingCTA from "@/components/ClosingCTA";
import Faq from "@/components/Faq";
import ServiceContact from "@/components/ServiceContact";
import ServicePartners from "@/components/ServicePartners";
import { CardGrid } from "@/components/service-blocks";

const services = [
  {
    title: "Expatriate Secondment Advisory",
    description:
      "Tax, permanent establishment risk, salary structuring, social security and foreign exchange considerations for inbound and outbound assignees.",
  },
  {
    title: "Visa & Banking Support",
    description:
      "Documentation assistance for employment visa applications and banking requirements for expatriates with Indian assignments.",
  },
  {
    title: "FRRO Registration",
    description:
      "Support with applicable Foreigners Regional Registration Office (FRRO) registration requirements for foreign nationals.",
  },
  {
    title: "PAN Assistance",
    description:
      "PAN application and related documentation support for expatriates with Indian tax obligations.",
  },
  {
    title: "Withholding & Tax Equalization",
    description:
      "Salary tax calculations, withholding return compliance and tax equalization support for assignees and their employers.",
  },
  {
    title: "Income Tax Returns",
    description:
      "Income-tax return filing for expatriates in India, including foreign asset and liability disclosure under the Black Money Act.",
  },
  {
    title: "Exit Formalities",
    description:
      "Support with tax clearance certificates and relevant departure formalities when an assignment concludes.",
  },
];

export default function ExpatriatesClient() {
  return (
    <>
      <PageHero
        heading="Making International Mobility Simpler"
        description="Practical tax and regulatory support for expatriates and businesses managing international employee assignments in India, from arrival through exit."
      />

      <CardGrid heading="Support from arrival to exit." items={services} />

      <ServiceContact path="/services/expatriates" />

      <ServicePartners path="/services/expatriates" />

      <Faq path="/services/expatriates" />

      <ClosingCTA heading="Moving people in or out of India?" cta="Discuss expatriate tax" />
    </>
  );
}
