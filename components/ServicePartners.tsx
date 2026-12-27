import HeadingWords from "@/components/motion/HeadingWords";
import Reveal from "@/components/motion/Reveal";
import PartnerRow from "@/components/PartnerRow";
import { teamPageContent } from "@/content/team-content";

/** The partners who handle a service, linked to their profiles. */
export default function ServicePartners({ path }: { path: string }) {
  const partners = teamPageContent.members.filter((m) => m.services.includes(path));
  if (!partners.length) return null;

  return (
    <section aria-labelledby="partners-heading" className="bg-vcmv-cream/60">
      <div className="mx-auto grid max-w-7xl gap-6 px-3 py-10 sm:px-8 md:py-12 lg:grid-cols-[1fr_1.7fr] lg:items-center lg:gap-20 lg:px-12">
        <h2 id="partners-heading" className="px-2 text-[clamp(1.9rem,3.6vw,2.75rem)] sm:px-0">
          <HeadingWords text={partners.length > 1 ? "Partners for this work" : "Partner for this work"} />
        </h2>
        <ul className="grid gap-2 md:gap-3">
          {partners.map((m, i) => (
            <li key={m.id}>
              <Reveal delay={i * 0.1}>
                <PartnerRow member={m} />
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
