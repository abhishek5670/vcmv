import HeadingWords from "@/components/motion/HeadingWords";
import { Plus } from "lucide-react";
import { faqs } from "@/content/faq-content";

/** Common questions for a page. Native <details>, so every answer is in the HTML. */
export default function Faq({ path }: { path: string }) {
  const items = faqs[path];
  if (!items) return null;

  return (
    <section aria-labelledby="faq-heading" className="bg-vcmv-sand">
      <div className="mx-auto grid max-w-7xl gap-8 px-5 py-10 sm:px-8 md:py-14 lg:py-16 lg:grid-cols-[1fr_1.7fr] lg:gap-20 lg:px-12">
        <h2 id="faq-heading" className="text-[clamp(2rem,4.2vw,3.25rem)]"><HeadingWords text="Common questions" /></h2>
        <div className="border-t border-vcmv-charcoal/20">
          {items.map((item, i) => (
            <details key={item.question} name="faq" open={i === 0} className="faq group/faq border-b border-vcmv-charcoal/20">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-5 py-5 md:py-6 [&::-webkit-details-marker]:hidden">
                <h3 className="text-xl leading-snug md:text-[1.4rem]">{item.question}</h3>
                <Plus
                  aria-hidden="true"
                  className="h-5 w-5 shrink-0 text-vcmv-taupe transition-[rotate] duration-500 ease-(--ease-out-quint) group-open/faq:rotate-45"
                />
              </summary>
              <p className="max-w-[62ch] pb-7 text-lg text-vcmv-taupe">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
