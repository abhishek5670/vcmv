import Image from "next/image";
import Link from "next/link";
import { MapPin, Phone } from "lucide-react";
import { IconBrandLinkedin } from "@tabler/icons-react";
import FooterGroup from "@/components/footer/FooterGroup";
import OfficeStatus from "@/components/footer/OfficeStatus";
import { serviceGroups } from "@/content/services-content";
import { teamPageContent } from "@/content/team-content";
import BrandLogo from "@/components/BrandLogo";
import { LINKEDIN_HREF } from "@/lib/contact";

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
      <div className="mx-auto max-w-7xl px-5 pt-10 sm:px-8 md:pt-14 lg:px-12">
        {/* Direct lines and the office */}
        <div className="grid gap-7 md:gap-10 lg:grid-cols-[1.35fr_1fr] lg:gap-20">
          <div>
            <h2 className="text-[clamp(1.5rem,3vw,2.5rem)] text-vcmv-ivory">Call a partner directly.</h2>
            <ul className="mt-5 max-sm:grid max-sm:grid-cols-3 max-sm:gap-2 md:mt-8">
              {teamPageContent.members.map((m) => (
                <li key={m.id} className="sm:border-t sm:border-white/15 sm:last:border-b">
                  <a
                    href={`tel:${m.phone.replace(/\s+/g, "")}`}
                    className="group/line flex items-center gap-4 no-underline max-sm:h-full max-sm:flex-col max-sm:gap-2 max-sm:rounded-2xl max-sm:bg-vcmv-charcoal max-sm:px-2 max-sm:py-3 max-sm:text-center sm:py-3.5"
                    aria-label={`Call ${m.name}, ${m.focus}`}
                  >
                    <Image
                      src={m.portrait}
                      alt=""
                      sizes="56px"
                      className="h-13 w-13 shrink-0 rounded-full object-cover object-top"
                    />
                    <span className="min-w-0 sm:flex-1">
                      <span className="block font-wide text-[0.95rem] font-medium leading-tight sm:text-lg text-vcmv-ivory transition-colors duration-300 group-hover/line:text-vcmv-brass">
                        {m.name}
                      </span>
                      <span className="mt-0.5 block text-[0.95rem] leading-snug max-sm:hidden">{m.focus}</span>
                    </span>
                    <span className="hidden tabular-nums text-vcmv-ivory sm:block">{m.phone}</span>
                    <span
                      aria-hidden="true"
                      className="grid h-9 w-9 shrink-0 max-sm:mt-auto sm:h-10 sm:w-10 place-items-center rounded-full border border-white/25 text-vcmv-ivory transition-colors duration-300 group-hover/line:border-vcmv-brass group-hover/line:bg-vcmv-brass group-hover/line:text-vcmv-ink"
                    >
                      <Phone className="h-4 w-4" />
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col items-start sm:rounded-[1.5rem] sm:bg-vcmv-charcoal sm:p-8">
            <h2 className="text-xl text-vcmv-ivory sm:text-2xl">Visit the office</h2>
            <address className="mt-2 not-italic leading-normal sm:mt-4 sm:max-w-[34ch] sm:text-lg sm:leading-relaxed">
              Willingdon Crescent, 4th Floor, No. 6/2, Dr. S.S. Badrinath Road, Thousand Lights West,
              Nungambakkam, Chennai 600 006
            </address>
            <div className="mb-4 mt-3 sm:mb-6 sm:mt-5 sm:space-y-1">
              <OfficeStatus />
              <p>Monday to Friday, 9:30 am to 6:30 pm</p>
            </div>
            <div className="mt-auto flex flex-wrap items-center gap-x-3 gap-y-2">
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
                href={LINKEDIN_HREF}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="V C M V & Associates LLP on LinkedIn"
                className="grid h-12 w-12 place-items-center rounded-full border border-white/25 text-vcmv-ivory transition-colors duration-300 hover:border-vcmv-brass hover:bg-vcmv-brass hover:text-vcmv-ink"
              >
                <IconBrandLinkedin aria-hidden="true" className="h-6 w-6" stroke={1.75} />
              </a>
              <a
                href="mailto:monish@vcmv.in"
                className="py-2 text-vcmv-ivory no-underline sm:px-2 transition-colors duration-300 hover:text-vcmv-brass"
              >
                monish@vcmv.in
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 hidden gap-x-8 md:grid md:grid-cols-4">
          {serviceGroups.map((group) => (
            <FooterGroup key={group.id} title={group.title} links={group.services} />
          ))}
          <FooterGroup title="The Firm" links={firm} />
        </div>

        <div className="mt-10 hidden gap-6 md:flex md:flex-row md:items-end md:justify-between">
          <Link href="/" aria-label="V C M V & Associates LLP, home">
            <BrandLogo className="-ml-1.5 h-16" />
          </Link>
          <p className="text-lg text-vcmv-cream">Chartered Accountants, Chennai</p>
        </div>

        <div className="mt-6 flex flex-col gap-x-8 border-t border-white/15 py-3 text-[0.8125rem] min-[400px]:text-[0.875rem] md:py-5 md:text-[0.95rem] md:flex-row md:items-center md:justify-between">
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
