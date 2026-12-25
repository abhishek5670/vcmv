import Image from "next/image";
import Link from "next/link";
import { MapPin, Phone } from "lucide-react";
import FooterGroup from "@/components/footer/FooterGroup";
import OfficeStatus from "@/components/footer/OfficeStatus";
import { serviceGroups } from "@/content/services-content";
import { teamPageContent } from "@/content/team-content";
import logo from "@/public/VCMV-logo.png";

const firm = [
  { label: "About", href: "/about" },
  { label: "Team", href: "/team" },
  { label: "Gallery", href: "/gallery" },
  { label: "Insights", href: "/insights" },
  { label: "Contact", href: "/contact" },
];

const legal = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms of Use", href: "/terms-of-use" },
  { label: "Disclaimer", href: "/disclaimer" },
];

const MAP_HREF =
  "https://www.google.com/maps/search/?api=1&query=VCMV+%26+Associates+LLP%2C+Willingdon+Crescent%2C+Nungambakkam%2C+Chennai+600006";

export default function Footer() {
  return (
    <footer className="overflow-hidden bg-vcmv-ink text-vcmv-cream">
      <div className="mx-auto max-w-7xl px-5 pt-14 sm:px-8 md:pt-20 lg:px-12">
        {/* Direct lines and the office */}
        <div className="grid gap-10 lg:grid-cols-[1.35fr_1fr] lg:gap-20">
          <div>
            <h2 className="text-[clamp(1.75rem,3vw,2.5rem)] text-vcmv-ivory">Call a partner directly.</h2>
            <ul className="mt-6 md:mt-8">
              {teamPageContent.members.map((m) => (
                <li key={m.id} className="border-t border-white/15 last:border-b">
                  <a
                    href={`tel:${m.phone.replace(/\s+/g, "")}`}
                    className="group/line flex items-center gap-4 py-3.5 no-underline"
                  >
                    <Image
                      src={m.portrait}
                      alt=""
                      sizes="56px"
                      className="h-13 w-13 shrink-0 rounded-full object-cover object-top"
                    />
                    <span className="min-w-0 flex-1">
                      <span className="block font-wide text-lg font-medium leading-tight text-vcmv-ivory transition-colors duration-300 group-hover/line:text-vcmv-brass">
                        {m.name}
                      </span>
                      <span className="block text-[0.95rem] mt-0.5 leading-snug">{m.focus}</span>
                    </span>
                    <span className="hidden tabular-nums text-vcmv-ivory sm:block">{m.phone}</span>
                    <span
                      aria-hidden="true"
                      className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/25 text-vcmv-ivory transition-colors duration-300 group-hover/line:border-vcmv-brass group-hover/line:bg-vcmv-brass group-hover/line:text-vcmv-ink"
                    >
                      <Phone className="h-4 w-4" />
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col items-start rounded-[1.5rem] bg-vcmv-charcoal p-6 sm:p-8">
            <h2 className="text-2xl text-vcmv-ivory">Visit the office</h2>
            <address className="mt-4 max-w-[34ch] font-serif text-lg not-italic leading-relaxed">
              Willingdon Crescent, 4th Floor, No. 6/2, Dr. S.S. Badrinath Road, Thousand Lights West,
              Nungambakkam, Chennai 600 006
            </address>
            <div className="mb-6 mt-5 space-y-1">
              <OfficeStatus />
              <p>Monday to Friday, 9:30 am to 6:30 pm</p>
            </div>
            <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-2">
              <a
                href={MAP_HREF}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center gap-2.5 rounded-full bg-vcmv-brass px-6 font-medium text-vcmv-ink no-underline transition-colors duration-300 hover:bg-vcmv-sand"
              >
                <MapPin aria-hidden="true" className="h-4 w-4" />
                Get directions
              </a>
              <a
                href="mailto:monish@vcmv.in"
                className="py-2 text-vcmv-ivory no-underline transition-colors duration-300 hover:text-vcmv-brass"
              >
                monish@vcmv.in
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 grid gap-x-8 max-md:border-t max-md:border-white/15 md:mt-16 md:grid-cols-4">
          {serviceGroups.map((group) => (
            <FooterGroup key={group.id} title={group.title} links={group.services} />
          ))}
          <FooterGroup title="The firm" links={firm} />
        </div>

        <div className="mt-10 flex flex-col gap-6 md:mt-16 md:flex-row md:items-end md:justify-between">
          <Link href="/" aria-label="V C M V & Associates LLP, home">
            <Image src={logo} alt="" sizes="260px" className="h-12 w-auto" />
          </Link>
          <p className="font-serif text-lg text-vcmv-cream">Chartered Accountants, Chennai</p>
        </div>

        <div className="mt-6 flex flex-col gap-x-8 gap-y-1 border-t border-white/15 py-5 text-[0.95rem] md:flex-row md:items-center md:justify-between">
          <ul className="flex flex-wrap gap-x-6 md:order-last">
            {legal.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="inline-block py-2 no-underline transition-colors duration-300 hover:text-vcmv-brass"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <p>
            &copy; {new Date().getFullYear()} V C M V &amp; Associates LLP. Created by{" "}
            <a
              href="https://zgendigital.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block py-1.5 text-vcmv-brass underline-offset-4 hover:underline"
            >
              zgendigital.com
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
