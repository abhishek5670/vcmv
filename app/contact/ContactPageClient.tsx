"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown, Mail, Phone } from "lucide-react";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/motion/Reveal";

const services = [
  "Forensic Audit and Investigation Services",
  "Stock Audit and Inventory Verification Services",
  "IPO Advisory and Capital Market Services",
  "Foreign Company Incorporation and India Entry Advisory",
  "Direct Tax",
  "International Tax",
  "Transfer Pricing",
  "GST & Indirect Tax",
  "Assurance & Audit",
  "Tax Litigation",
  "Business Valuation",
  "Mergers & Acquisitions",
  "Taxation of Expatriates",
  "Other",
];

const fieldClass =
  "mt-2 w-full rounded-2xl border border-vcmv-taupe/50 bg-white px-5 py-3.5 text-base text-vcmv-charcoal transition-colors duration-200 placeholder:text-vcmv-taupe/85 hover:border-vcmv-taupe focus:border-vcmv-charcoal";
const labelClass = "block text-base font-medium text-vcmv-charcoal";

const hours = [
  { day: "Monday to Friday", time: "9:30 am to 6:30 pm" },
  { day: "Saturday", time: "By appointment" },
  { day: "Sunday", time: "Closed" },
];

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

export default function ContactPageClient() {
  const [formState, setFormState] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [submittedWhatsappUrl, setSubmittedWhatsappUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    // Build WhatsApp message formatted for +91 99628 69428
    const whatsappMessage = encodeURIComponent(
      `*New Enquiry from V C M V Website*\n\n` +
        `*Name:* ${formState.name}\n` +
        `*Company:* ${formState.company || "—"}\n` +
        `*Email:* ${formState.email}\n` +
        `*Phone:* ${formState.phone || "—"}\n` +
        `*Service:* ${formState.service || "—"}\n\n` +
        `*Message:*\n${formState.message}`
    );
    const directWhatsappUrl = `https://wa.me/919962869428?text=${whatsappMessage}`;

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formState),
      });
      const data = await res.json().catch(() => ({}));
      const targetUrl = data.whatsappUrl || directWhatsappUrl;
      setSubmittedWhatsappUrl(targetUrl);
      setSubmitted(true);
      // Attempt to open WhatsApp directly
      try {
        window.open(targetUrl, "_blank", "noopener,noreferrer");
      } catch {
        // Handled by the fallback button on screen
      }
    } catch {
      // Even if API route has a network glitch, still direct message to WhatsApp
      setSubmittedWhatsappUrl(directWhatsappUrl);
      setSubmitted(true);
      try {
        window.open(directWhatsappUrl, "_blank", "noopener,noreferrer");
      } catch {
        // Handled by the fallback button on screen
      }
    } finally {
      setLoading(false);
    }
  };

  // The confirmation is shorter than the form, so on phones it would end up off screen
  const statusRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (submitted) statusRef.current?.scrollIntoView({ block: "center" });
  }, [submitted]);

  const set =
    (key: keyof typeof formState) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
      setFormState({ ...formState, [key]: e.target.value });

  return (
    <>
      <PageHero
        heading="Let's talk about your business."
        description="Tell us whether it is tax advice, an audit, a transaction or a regulatory issue. A partner will get back to you."
      />

      <section className="bg-vcmv-ivory">
        <div className="mx-auto grid max-w-7xl gap-4 px-3 py-10 sm:px-8 md:py-20 lg:grid-cols-[1.6fr_1fr] lg:gap-6 lg:px-12">
          <Reveal className="rounded-[1.75rem] bg-white px-5 py-8 sm:p-10 lg:p-14">
            {submitted ? (
              <div ref={statusRef} role="status" className="flex h-full flex-col items-start justify-center">
                <h2 className="text-[clamp(1.9rem,3.6vw,2.9rem)]">
                  Thank you, {formState.name || "for reaching out"}.
                </h2>
                <p className="mt-4 max-w-[52ch] text-lg text-vcmv-taupe">
                  Your enquiry is ready as a WhatsApp message to +91 99628 69428. If the chat did not open by
                  itself, use the button below to send it.
                </p>
                {submittedWhatsappUrl && (
                  <a
                    href={submittedWhatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-8 inline-flex min-h-13 items-center justify-center gap-3 rounded-full bg-vcmv-gold px-7 py-3 font-medium text-vcmv-charcoal no-underline transition-colors duration-300 hover:bg-vcmv-cream"
                  >
                    <WhatsAppIcon className="h-5 w-5" />
                    Send on WhatsApp
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setSubmittedWhatsappUrl("");
                    setFormState({ name: "", company: "", email: "", phone: "", service: "", message: "" });
                  }}
                  className="mt-4 min-h-11 cursor-pointer font-medium underline decoration-vcmv-gold decoration-2 underline-offset-4"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <>
                <h2 className="text-[clamp(1.9rem,3.6vw,2.9rem)]">Tell us how we can help.</h2>
                <form onSubmit={handleSubmit} className="mt-8 grid gap-x-5 gap-y-6 md:grid-cols-2">
                  <div>
                    <label htmlFor="contact-name" className={labelClass}>
                      Full name (required)
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      autoComplete="name"
                      required
                      value={formState.name}
                      onChange={set("name")}
                      className={fieldClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-company" className={labelClass}>
                      Company name
                    </label>
                    <input
                      id="contact-company"
                      type="text"
                      autoComplete="organization"
                      value={formState.company}
                      onChange={set("company")}
                      className={fieldClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-email" className={labelClass}>
                      Email address (required)
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      autoComplete="email"
                      required
                      placeholder="you@company.com"
                      value={formState.email}
                      onChange={set("email")}
                      className={fieldClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-phone" className={labelClass}>
                      Phone number
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      autoComplete="tel"
                      value={formState.phone}
                      onChange={set("phone")}
                      className={fieldClass}
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label htmlFor="contact-service" className={labelClass}>
                      Service
                    </label>
                    <div className="relative">
                      <select
                        id="contact-service"
                        value={formState.service}
                        onChange={set("service")}
                        className={`${fieldClass} cursor-pointer appearance-none pr-12`}
                      >
                        <option value="">Select a service</option>
                        {services.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                      <ChevronDown
                        aria-hidden="true"
                        className="pointer-events-none absolute bottom-4 right-5 h-5 w-5 text-vcmv-taupe"
                      />
                    </div>
                  </div>
                  <div className="md:col-span-2">
                    <label htmlFor="contact-message" className={labelClass}>
                      Message (required)
                    </label>
                    <textarea
                      id="contact-message"
                      required
                      rows={5}
                      placeholder="What do you need help with?"
                      value={formState.message}
                      onChange={set("message")}
                      className={`${fieldClass} resize-y`}
                    />
                  </div>
                  <div className="md:col-span-2">
                    <button
                      type="submit"
                      disabled={loading}
                      className="inline-flex min-h-13 w-full cursor-pointer items-center justify-center rounded-full bg-vcmv-charcoal px-9 py-3 font-medium text-vcmv-ivory transition-colors duration-300 hover:bg-vcmv-taupe disabled:cursor-wait disabled:opacity-70 sm:w-auto"
                    >
                      {loading ? "Preparing…" : "Send enquiry"}
                    </button>
                    <p className="mt-3 text-[0.95rem] text-vcmv-taupe">
                      This opens WhatsApp with your enquiry filled in, ready to send.
                    </p>
                    {error && (
                      <p role="alert" className="mt-3 font-medium text-[#a93226]">
                        {error}
                      </p>
                    )}
                  </div>
                </form>
              </>
            )}
          </Reveal>

          <div className="grid gap-4 md:max-lg:grid-cols-2 lg:gap-6">
            <Reveal delay={0.08}>
              <div className="h-full rounded-[1.75rem] bg-vcmv-charcoal px-6 py-8 text-vcmv-cream sm:p-10">
                <h2 className="text-3xl text-vcmv-ivory">Our office</h2>
                <address className="mt-5 text-lg not-italic leading-relaxed">
                  Willingdon Crescent, 4th Floor,
                  <br />
                  No. 6/2, Dr. S.S. Badrinath Road,
                  <br />
                  Thousand Lights West, Nungambakkam,
                  <br />
                  Chennai, Tamil Nadu 600 006
                </address>
                <div className="mt-5 flex flex-col items-start">
                  <a
                    href="tel:+919962869428"
                    className="inline-flex items-center gap-3 py-2.5 text-lg no-underline transition-colors hover:text-vcmv-gold"
                  >
                    <Phone aria-hidden="true" className="h-5 w-5 text-vcmv-gold" />
                    +91 99628 69428
                  </a>
                  <a
                    href="mailto:monish@vcmv.in"
                    className="inline-flex items-center gap-3 py-2.5 text-lg no-underline transition-colors hover:text-vcmv-gold"
                  >
                    <Mail aria-hidden="true" className="h-5 w-5 text-vcmv-gold" />
                    monish@vcmv.in
                  </a>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.16} className="flex flex-col gap-4 lg:gap-6">
              <div className="flex-1 rounded-[1.75rem] bg-vcmv-cream/70 px-6 py-8 sm:p-10">
                <h2 className="text-3xl">Hours</h2>
                <dl className="mt-5 space-y-3">
                  {hours.map(({ day, time }) => (
                    <div key={day} className="flex flex-wrap justify-between gap-x-4">
                      <dt className="text-vcmv-taupe">{day}</dt>
                      <dd className="font-medium">{time}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <a
                href="https://wa.me/919962869428"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 rounded-[1.75rem] bg-vcmv-gold px-6 py-6 text-lg font-medium text-vcmv-charcoal no-underline transition-colors duration-300 hover:bg-vcmv-cream"
              >
                <WhatsAppIcon className="h-6 w-6" />
                Chat on WhatsApp
              </a>
            </Reveal>
          </div>
        </div>

        <div className="mx-auto max-w-[96rem] px-3 pb-3 sm:px-6 sm:pb-6">
          <h2 className="sr-only">Map</h2>
          <div className="skeleton rounded-[1.75rem]">
          <iframe
            title="V C M V & Associates LLP office location"
            src="https://maps.google.com/maps?q=V%20C%20M%20V%20%26%20Associates%20LLP%2C%20Willingdon%20Crescent%2C%206/2%20Dr%20S%20S%20Badrinath%20Road%2C%20Nungambakkam%2C%20Chennai%20600006&z=16&output=embed"
            className="relative z-10 h-[26rem] w-full border-0 lg:h-[32rem]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
          </div>
        </div>
      </section>
    </>
  );
}
