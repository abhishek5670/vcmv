import { Phone } from "lucide-react";
import CTAButton from "@/components/ui/cta-button";
import Reveal from "@/components/motion/Reveal";
import { closingCTA } from "@/content/site-content";

/** Closing invitation used at the end of every page. */
export default function ClosingCTA({
  heading = closingCTA.heading,
  body = closingCTA.body,
  cta = closingCTA.cta,
}: {
  heading?: string;
  body?: string;
  cta?: string;
}) {
  return (
    <section id="contact" className="bg-vcmv-ivory px-3 py-12 sm:px-6 md:py-20">
      <Reveal className="mx-auto max-w-[88rem]">
        <div className="grid gap-8 rounded-[2rem] bg-vcmv-gold px-6 py-12 sm:p-12 lg:grid-cols-[1.5fr_1fr] lg:items-end lg:p-20">
          <h2 className="max-w-[18ch] text-[clamp(2.1rem,5.2vw,4.4rem)]">{heading}</h2>
          <div>
            <p className="max-w-[40ch] text-lg text-vcmv-charcoal">{body}</p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <CTAButton href="/contact" variant="dark">
                {cta}
              </CTAButton>
              <a
                href="tel:+919962869428"
                className="inline-flex min-h-13 items-center justify-center gap-3 whitespace-nowrap rounded-full border border-vcmv-charcoal/40 px-7 py-3 text-base font-medium text-vcmv-charcoal no-underline transition-colors duration-300 hover:border-vcmv-charcoal hover:bg-vcmv-charcoal/10"
              >
                <Phone aria-hidden="true" className="h-4 w-4" />
                +91 99628 69428
              </a>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
