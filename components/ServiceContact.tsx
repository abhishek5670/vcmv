import { Check } from "lucide-react";
import ContactStrip from "@/components/ContactStrip";
import HeadingWords from "@/components/motion/HeadingWords";
import Reveal from "@/components/motion/Reveal";
import { nextSteps, serviceContact } from "@/content/service-contact";
import { contactTopics } from "@/content/site-content";
import { teamPageContent } from "@/content/team-content";
import { cn } from "@/lib/utils";

/** On every service page: a contact strip, then what happens after someone gets in touch. */
export default function ServiceContact({ path, className }: { path: string; className?: string }) {
  const service = serviceContact[path];
  if (!service) return null;

  const owner = contactTopics.find((t) => t.service === service.topic)?.partner;
  const partner = teamPageContent.members.find((m) => m.id === owner && m.services.includes(path));

  return (
    <div className={cn("bg-vcmv-ivory", className)}>
      <ContactStrip
        question={service.question}
        text={partner ? `Talk to ${partner.name}, the partner who handles this work.` : undefined}
        partner={partner}
        topic={service.topic}
      />

      <section aria-labelledby="next-heading" className="mx-auto max-w-7xl px-5 py-10 sm:px-8 md:py-12 lg:px-12">
        <h2 id="next-heading" className="max-w-[20ch] text-[clamp(1.9rem,3.6vw,2.75rem)]">
          <HeadingWords text="What happens when you contact us" />
        </h2>
        <div className="mt-7 grid gap-8 lg:grid-cols-[1.9fr_1fr] lg:gap-12">
          <ol className="grid gap-6 md:grid-cols-3 md:gap-8">
            {nextSteps.map((step, i) => (
              <li key={step.title} className="border-t-2 border-vcmv-gold pt-4">
                <h3 className="text-xl leading-tight">
                  {i + 1}. {step.title}
                </h3>
                <p className="mt-2 text-vcmv-taupe">{step.text}</p>
              </li>
            ))}
          </ol>
          <Reveal className="rounded-[1.5rem] bg-vcmv-cream/60 p-5 sm:p-6">
            <h3 className="text-xl leading-tight">Helpful to have ready</h3>
            <ul className="mt-3 grid gap-2">
              {service.ready.map((item) => (
                <li key={item} className="flex gap-2.5 leading-snug">
                  <Check aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={2.5} />
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-3 text-vcmv-taupe">Do not have these? Call anyway.</p>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
