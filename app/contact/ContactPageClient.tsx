"use client";

import { Suspense, useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { Mail, MapPin, Phone } from "lucide-react";
import EnquiryForm from "@/components/contact/EnquiryForm";
import Breadcrumbs from "@/components/Breadcrumbs";
import OfficeStatus from "@/components/footer/OfficeStatus";
import RevealWords from "@/components/motion/RevealWords";
import { contactTopics } from "@/content/site-content";
import { teamPageContent } from "@/content/team-content";
import { cn } from "@/lib/utils";

const partners = teamPageContent.members;

/** Picks up ?service= from links elsewhere on the site. On its own so the page itself stays in the HTML. */
function ServiceFromLink({ onService }: { onService: (service: string) => void }) {
  const service = useSearchParams().get("service");
  useEffect(() => {
    if (service) onService(service);
  }, [service, onService]);
  return null;
}

/** Call a partner directly, or fill in three short steps. The topic brings up the partner who handles it. */
export default function ContactPageClient() {
  const [topic, setTopic] = useState("");
  const [partnerId, setPartnerId] = useState(partners[0].id);
  const [step, setStep] = useState(0);

  const partner = partners.find((p) => p.id === partnerId) ?? partners[0];

  const chooseTopic = useCallback((service: string) => {
    const found = contactTopics.find((t) => t.service === service);
    if (!found) return;
    setTopic(found.service);
    setPartnerId(found.partner);
  }, []);

  // A link that names a topic has already answered the first question
  const openTopic = useCallback(
    (service: string) => {
      if (!contactTopics.some((t) => t.service === service)) return;
      chooseTopic(service);
      setStep(1);
    },
    [chooseTopic]
  );

  return (
    <>
      <Suspense fallback={null}>
        <ServiceFromLink onService={openTopic} />
      </Suspense>

      <section className="bg-vcmv-charcoal text-vcmv-cream">
        <div className="mx-auto max-w-7xl px-3 pb-6 pt-20 sm:px-8 md:pt-24 lg:px-12 lg:pb-12 lg:pt-28">
          <div className="grid gap-5 px-2 sm:px-0 lg:grid-cols-[1fr_auto] lg:items-end lg:gap-12">
            <div>
              <Breadcrumbs />
              <h1 className="mt-2 text-[clamp(2.2rem,4.6vw,3.9rem)] leading-[1.06] tracking-[-0.03em] text-vcmv-ivory lg:max-w-[14ch]">
                <RevealWords text="Talk to the right partner." mark="right" />
              </h1>
            </div>
            <p className="max-w-[40ch] text-lg leading-relaxed sm:text-xl lg:pb-2">
              Call a partner now, or fill in three short steps and we will get back to you.
            </p>
          </div>

          <div className="mt-6 grid gap-3 lg:mt-9 lg:grid-cols-[1fr_1.2fr] lg:gap-4">
            {/* Three portraits; the chosen one opens and its direct line appears below */}
            <div className="flex min-w-0 flex-col rounded-[1.75rem] bg-vcmv-ink p-2.5 sm:p-3">
              <div role="group" aria-label="Choose a partner" className="flex h-60 gap-2 sm:h-96 lg:h-auto lg:min-h-[21rem] lg:flex-1">
                {partners.map((p) => {
                  const on = p.id === partner.id;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      aria-label={`${p.name}, ${p.focus}`}
                      aria-pressed={on}
                      onClick={() => setPartnerId(p.id)}
                      className={cn(
                        "group/pick relative min-w-0 basis-0 cursor-pointer overflow-hidden rounded-[1.25rem] bg-vcmv-cream transition-[flex-grow] duration-700 ease-(--ease-out-quint)",
                        on ? "grow-[2.6]" : "grow"
                      )}
                    >
                      <Image
                        src={p.portrait}
                        alt=""
                        fill
                        loading="eager"
                        sizes="(max-width: 1023px) 60vw, 30rem"
                        className={cn(
                          "object-cover transition-[filter,scale] duration-700 ease-(--ease-out-quint)",
                          on ? "object-[50%_12%]" : "object-top brightness-75 saturate-50 group-hover/pick:scale-105 group-hover/pick:brightness-100"
                        )}
                      />
                      <span
                        aria-hidden="true"
                        className={cn(
                          "absolute inset-x-0 bottom-0 bg-linear-to-t from-vcmv-ink/85 to-transparent pb-3 pt-10 text-center font-medium text-vcmv-ivory transition-opacity duration-300",
                          on && "opacity-0"
                        )}
                      >
                        {p.name.split(" ")[0]}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="grid gap-4 px-2.5 pb-2 pt-4 sm:max-lg:grid-cols-[1fr_auto] sm:items-center sm:px-4 sm:pb-3">
                <div aria-live="polite" key={partner.id} className="animate-fade-up">
                  <h2 className="text-[1.6rem] text-vcmv-ivory sm:text-3xl">{partner.name}</h2>
                  <p className="mt-1 leading-snug">{partner.focus}</p>
                </div>
                <div className="flex gap-2">
                  <a
                    href={`tel:${partner.phone.replace(/\s+/g, "")}`}
                    aria-label={`Call ${partner.name} on ${partner.phone}`}
                    className="accent-fill flex min-h-15 flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full px-2 font-wide text-[1.05rem] min-[385px]:gap-3 min-[385px]:px-6 min-[385px]:text-xl font-medium tabular-nums text-vcmv-ink no-underline transition-[filter,scale] duration-300 hover:brightness-110 active:scale-[0.98]"
                  >
                    <Phone aria-hidden="true" className="h-5 w-5 motion-safe:animate-ring" />
                    {partner.phone}
                  </a>
                  <a
                    href={`mailto:${partner.email}`}
                    aria-label={`Email ${partner.name}`}
                    className="grid w-13 shrink-0 min-[385px]:w-15 place-items-center rounded-full bg-white/10 text-vcmv-ivory transition-colors duration-300 hover:bg-white/20"
                  >
                    <Mail aria-hidden="true" className="h-5 w-5" />
                  </a>
                </div>
              </div>
            </div>

            <EnquiryForm topic={topic} onTopic={chooseTopic} step={step} onStep={setStep} partner={partner} />
          </div>
        </div>
      </section>

      {/* Full address and directions are in the footer */}
      <section aria-labelledby="map-heading" className="bg-vcmv-ivory">
        <div className="mx-auto grid max-w-7xl gap-3 px-3 py-6 sm:px-8 md:grid-cols-[1fr_2fr] md:gap-4 md:py-10 lg:px-12">
          <div className="flex flex-col justify-between gap-4 rounded-[1.5rem] bg-vcmv-charcoal p-6 text-vcmv-cream sm:p-8">
            <div>
              <h2 id="map-heading" className="flex items-center gap-2.5 text-2xl text-vcmv-ivory">
                <MapPin aria-hidden="true" className="h-6 w-6 text-vcmv-gold" />
                Nungambakkam, Chennai
              </h2>
              <p className="mt-3">Willingdon Crescent, 4th Floor, Dr. S.S. Badrinath Road</p>
            </div>
            <div>
              <OfficeStatus />
              <p>Monday to Friday, 9:30 am to 6:30 pm. Saturday by appointment.</p>
            </div>
          </div>
          <div className="skeleton overflow-hidden rounded-[1.5rem]">
            <iframe
              title="V C M V & Associates LLP office location"
              src="https://maps.google.com/maps?q=V%20C%20M%20V%20%26%20Associates%20LLP%2C%20Willingdon%20Crescent%2C%206/2%20Dr%20S%20S%20Badrinath%20Road%2C%20Nungambakkam%2C%20Chennai%20600006&z=16&output=embed"
              className="relative z-10 h-56 w-full border-0 md:h-72"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </>
  );
}
