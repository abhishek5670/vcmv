import HeadingWords from "@/components/motion/HeadingWords";
import { BriefcaseBusiness, Compass, ShieldCheck, TrendingUp, type LucideIcon } from "lucide-react";
import Drift from "@/components/motion/Drift";
import Photo from "@/components/ui/photo";
import Reveal from "@/components/motion/Reveal";
import { whyVCMV } from "@/content/site-content";
import { cn } from "@/lib/utils";
import teamPhoto from "@/public/gallery/celebration.jpg";

const icons: Record<string, LucideIcon> = {
  expertise: BriefcaseBusiness,
  integrity: ShieldCheck,
  "practical-thinking": Compass,
  "client-value": TrendingUp,
};

/** Four principles, always readable: a photo over a list that lights up on scroll on phones, beside four cards on desktop. */
export default function WhyVCMV() {
  return (
    <section id="expertise" className="bg-white">
      <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8 md:py-14 lg:grid lg:grid-cols-[1fr_1.35fr] lg:gap-10 lg:px-12 lg:py-16">
        <div className="lg:flex lg:flex-col lg:gap-8">
          <h2 className="max-w-[20ch] text-[clamp(2.1rem,5vw,4rem)] lg:text-[clamp(2.6rem,3.6vw,3.4rem)]"><HeadingWords text={whyVCMV.heading} /></h2>
          <div className="relative mt-6 aspect-[3/2] overflow-hidden rounded-[1.5rem] bg-vcmv-cream sm:aspect-[2/1] lg:mt-0 lg:aspect-auto lg:min-h-56 lg:flex-1 lg:rounded-[1.75rem]">
            <Drift>
              <Photo
                src={teamPhoto}
                alt="Five colleagues at V C M V smiling as they lean in with their hands together"
                sizes="(max-width: 1023px) 100vw, 42rem"
                className="object-cover object-[50%_35%]"
              />
            </Drift>
          </div>
        </div>

        <ul className="mt-7 divide-y divide-vcmv-charcoal/15 border-y border-vcmv-charcoal/15 lg:mt-0 lg:grid lg:grid-cols-2 lg:gap-3 lg:divide-y-0 lg:border-y-0">
          {whyVCMV.pillars.map((pillar, i) => {
            const Icon = icons[pillar.id];
            const dark = i === 0 || i === 3;
            return (
              <li key={pillar.id} data-touch className="group/pillar relative">
                {/* Phones: the divider fills as the row reaches mid-screen */}
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 -top-px z-10 h-0.5 origin-left scale-x-0 bg-vcmv-gold transition-[scale] duration-700 ease-(--ease-out-quint) group-data-focus/pillar:scale-x-100 lg:hidden"
                />
                <Reveal delay={i * 0.08} className="h-full">
                  <div
                    className={cn(
                      "grid grid-cols-[1fr_auto] gap-2 py-5 sm:grid-cols-[14rem_1fr_auto] sm:gap-8 lg:flex lg:h-full lg:flex-col lg:gap-0 lg:rounded-[1.75rem] lg:p-7",
                      dark ? "lg:bg-vcmv-charcoal" : "lg:bg-vcmv-cream/60"
                    )}
                  >
                    <Icon
                      aria-hidden="true"
                      strokeWidth={1.4}
                      className={cn(
                        "draw h-8 w-8 text-vcmv-taupe transition-[scale,rotate] duration-500 ease-(--ease-out-quint) group-data-focus/pillar:-rotate-6 group-data-focus/pillar:scale-125 max-lg:col-start-2 max-lg:row-start-1 sm:max-lg:col-start-3 lg:h-10 lg:w-10",
                        dark && "lg:text-vcmv-gold"
                      )}
                    />
                    <h3 className={cn("text-2xl max-lg:row-start-1 lg:mt-6 lg:text-[1.7rem]", dark && "lg:text-vcmv-ivory")}>
                      {pillar.label}
                    </h3>
                    <p
                      className={cn(
                        "max-w-[52ch] text-vcmv-taupe max-sm:col-span-2 sm:max-lg:row-start-1 lg:mt-3 lg:text-lg lg:leading-relaxed",
                        dark && "lg:text-vcmv-cream"
                      )}
                    >
                      {pillar.copy}
                    </p>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
