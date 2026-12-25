import PageHero from "@/components/PageHero";

export interface LegalSection {
  title: string;
  content: string;
}

interface LegalPageProps {
  heading: string;
  description: string;
  updated: string;
  sections: LegalSection[];
}

export default function LegalPage({ heading, description, updated, sections }: LegalPageProps) {
  return (
    <>
      <PageHero heading={heading} description={description} />

      <div className="bg-vcmv-ivory">
        <div className="mx-auto max-w-4xl px-5 py-14 sm:px-8 md:py-20">
          <p className="text-vcmv-taupe">Last updated: {updated}</p>
          <div className="mt-10 space-y-10 md:mt-14 md:space-y-14">
            {sections.map((section) => (
              <section key={section.title}>
                <h2 className="text-[1.6rem] leading-tight md:text-3xl">{section.title}</h2>
                <p className="mt-3 max-w-[68ch] whitespace-pre-line text-lg text-vcmv-taupe">
                  {section.content}
                </p>
              </section>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
