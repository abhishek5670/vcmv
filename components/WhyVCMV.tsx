import { BriefcaseBusiness, Compass, ShieldCheck, TrendingUp, type LucideIcon } from "lucide-react";
import Photo from "@/components/ui/photo";
import Reveal from "@/components/motion/Reveal";
import { whyVCMV } from "@/content/site-content";
import { cn } from "@/lib/utils";
import teamPhoto from "@/public/life/celebration.jpg";

const icons: Record<string, LucideIcon> = {
  expertise: BriefcaseBusiness,
  integrity: ShieldCheck,
  "practical-thinking": Compass,
  "client-value": TrendingUp,
};

/** Four principles, always readable: a plain list on phones, a photo beside four cards on desktop. */
export default function WhyVCMV() {
  return (
    <section id="expertise" className="bg-white">
      <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8 md:py-14 lg:grid lg:grid-cols-[1fr_1.35fr] lg:gap-10 lg:px-12 lg:py-16">
        <div className="lg:flex lg:flex-col lg:gap-8">
          <h2 className="max-w-[20ch] text-[clamp(2.1rem,5vw,4rem)] lg:text-[clamp(2.6rem,3.6vw,3.4rem)]">
            {whyVCMV.heading}
          </h2>
          <div className="relative hidden min-h-56 flex-1 overflow-hidden rounded-[1.75rem] bg-vcmv-cream lg:block">
            <Photo
              src={teamPhoto}
              alt="Five colleagues at V C M V smiling as they lean in with their hands together"
              sizes="(max-width: 1023px) 1px, 36rem"
              className="object-cover object-[50%_35%]"
            />
          </div>
        </div>

        <ul className="mt-7 divide-y divide-vcmv-charcoal/15 border-y border-vcmv-charcoal/15 lg:mt-0 lg:grid lg:grid-cols-2 lg:gap-3 lg:divide-y-0 lg:border-y-0">
          {whyVCMV.pillars.map((pillar, i) => {
            const Icon = icons[pillar.id];
            const dark = i === 0 || i === 3;
            return (
              <li key={pillar.id}>
                <Reveal className="h-full">
                  <div
                    className={cn(
                      "grid gap-2 py-5 sm:grid-cols-[14rem_1fr] sm:gap-8 lg:flex lg:h-full lg:flex-col lg:gap-0 lg:rounded-[1.75rem] lg:p-7",
                      dark ? "lg:bg-vcmv-charcoal" : "lg:bg-vcmv-cream/60"
                    )}
                  >
                    <Icon
                      aria-hidden="true"
                      strokeWidth={1.4}
                      className={cn("hidden h-10 w-10 lg:block", dark ? "text-vcmv-gold" : "text-vcmv-taupe")}
                    />
                    <h3 className={cn("text-2xl lg:mt-6 lg:text-[1.7rem]", dark && "lg:text-vcmv-ivory")}>
                      {pillar.label}
                    </h3>
                    <p
                      className={cn(
                        "max-w-[52ch] text-vcmv-taupe lg:mt-3 lg:text-lg lg:leading-relaxed",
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
