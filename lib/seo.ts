import { LINKEDIN_HREF } from "@/lib/contact";
import type { Metadata } from "next";
import { faqs } from "@/content/faq-content";
import { LAST_UPDATED, breadcrumbs, commonShare, pages, shareImageName } from "@/content/pages";
import { serviceGroups } from "@/content/services-content";
import { credential, introduction, teamPageContent, type TeamMember } from "@/content/team-content";

export const SITE_URL = "https://vcmv.in";

/**
 * Where link previews load from. WhatsApp and others must be able to open the image, so this is
 * the address the site is really live on: Vercel gives vcmv.vercel.app until vcmv.in is connected
 * to the project, then vcmv.in after the next deploy. Firebase: see scripts/build-firebase.mjs.
 */
const liveHost = process.env.SITE_HOST || process.env.VERCEL_PROJECT_PRODUCTION_URL;
export const SHARE_URL = liveHost ? `https://${liveHost}` : SITE_URL;

export const SITE_NAME = "V C M V & Associates LLP";
export const ORG_ID = `${SITE_URL}/#organization`;
const WEBSITE_ID = `${SITE_URL}/#website`;

const absolute = (path: string) => `${SITE_URL}${path === "/" ? "" : path}`;

type PageSeo = {
  /** Full page title. Used as-is (bypasses the layout title template). */
  title: string;
  description: string;
  /** Route path starting with "/", e.g. "/services/direct-tax". Must be listed in content/pages.ts. */
  path: string;
  keywords?: string[];
};

/** The page's 1200×630 preview, its own or the common one, drawn by app/og/[name]/route.tsx. */
export function shareImage(path: string) {
  const share = pages[path].share ?? commonShare;
  return {
    url: `${SHARE_URL}/og/${shareImageName(path)}`,
    width: 1200,
    height: 630,
    type: "image/jpeg",
    alt: `${share.title}. ${share.line.replace("\n", ". ")}. ${SITE_NAME}`,
  };
}

/**
 * Per-page metadata with its own canonical URL, Open Graph and Twitter data.
 * Next.js merges metadata shallowly, so without this every page would inherit
 * the homepage's canonical, og:url and preview.
 */
export function buildMetadata({ title, description, path, keywords }: PageSeo): Metadata {
  const image = shareImage(path);
  return {
    title: { absolute: title },
    description,
    keywords,
    alternates: { canonical: path },
    openGraph: {
      type: pages[path].type === "ProfilePage" ? "profile" : "website",
      url: `${SHARE_URL}${path}`,
      title,
      description,
      siteName: SITE_NAME,
      locale: "en_IN",
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [{ url: image.url, alt: image.alt }],
    },
  };
}

/* ─── Structured data (schema.org) ──────────────────────────────────── */

const personId = (id: string) => `${SITE_URL}/team/${id}#person`;

/** Partners are searched for as "CA <name>", so both forms are stated. */
const personNames = (member: TeamMember) => ({
  alternateName: `CA ${member.name}`,
  honorificPrefix: "CA",
  honorificSuffix: credential(member),
});

function personNode(member: TeamMember) {
  return {
    "@type": "Person",
    "@id": personId(member.id),
    name: member.name,
    ...personNames(member),
    jobTitle: `${member.designation}, ${member.focus}`,
    description: `${introduction(member)} ${member.summary}`,
    hasOccupation: {
      "@type": "Occupation",
      name: "Chartered Accountant",
      occupationLocation: { "@type": "City", name: "Chennai" },
    },
    alumniOf: { "@type": "CollegeOrUniversity", name: "University of Madras" },
    ...(member.profiles && { sameAs: member.profiles }),
    image: `${SITE_URL}${member.image}`,
    url: `${SITE_URL}/team/${member.id}`,
    email: `mailto:${member.email}`,
    telephone: member.phone.replace(/\s+/g, ""),
    worksFor: { "@id": ORG_ID },
    knowsAbout: member.areasOfExpertise,
    hasCredential: {
      "@type": "EducationalOccupationalCredential",
      name: member.icaiStatus,
      recognizedBy: {
        "@type": "Organization",
        name: "The Institute of Chartered Accountants of India",
        url: "https://www.icai.org",
      },
    },
  };
}

/** The firm and the website. Printed on every page by the root layout. */
export function siteJsonLd() {
  return toJson([
    {
      "@type": "AccountingService",
      "@id": ORG_ID,
      name: SITE_NAME,
      legalName: SITE_NAME,
      foundingDate: "2017",
      alternateName: ["VCMV & Associates LLP", "VCMV", "V C M V"],
      url: SITE_URL,
      logo: { "@type": "ImageObject", url: `${SITE_URL}/icon-512.png`, width: 512, height: 512 },
      image: [`${SITE_URL}/og/home.jpg`],
      description:
        "Partner-led firm of Chartered Accountants in Chennai, India, advising businesses on tax, GST, audit, forensic audit, valuation, transactions and entry into India.",
      address: {
        "@type": "PostalAddress",
        streetAddress:
          "Willingdon Crescent, 4th Floor, No. 6/2, Dr. S.S. Badrinath Road, Thousand Lights West, Nungambakkam",
        addressLocality: "Chennai",
        addressRegion: "Tamil Nadu",
        postalCode: "600006",
        addressCountry: "IN",
      },
      geo: { "@type": "GeoCoordinates", latitude: 13.0604, longitude: 80.2496 },
      telephone: "+919962869428",
      email: "monish@vcmv.in",
      contactPoint: {
        "@type": "ContactPoint",
        telephone: "+919962869428",
        email: "monish@vcmv.in",
        contactType: "customer service",
        url: `${SITE_URL}/contact`,
      },
      // Add the Google Business Profile URL here once available
      sameAs: [LINKEDIN_HREF],
      openingHoursSpecification: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "09:30",
        closes: "18:30",
      },
      areaServed: [
        { "@type": "City", name: "Chennai" },
        { "@type": "Country", name: "India" },
      ],
      knowsAbout: serviceGroups.flatMap((g) => g.services.map((s) => s.label)),
      employee: teamPageContent.members.map((m) => ({
        "@type": "Person",
        "@id": personId(m.id),
        name: m.name,
        ...personNames(m),
        jobTitle: `${m.designation}, ${m.focus}`,
        url: `${SITE_URL}/team/${m.id}`,
      })),
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Services",
        itemListElement: serviceGroups.map((group) => ({
          "@type": "OfferCatalog",
          name: group.title,
          itemListElement: group.services.map((s) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", "@id": `${SITE_URL}${s.href}#service`, name: s.label, url: `${SITE_URL}${s.href}` },
          })),
        })),
      },
    },
    {
      "@type": "WebSite",
      "@id": WEBSITE_ID,
      url: SITE_URL,
      name: SITE_NAME,
      alternateName: "VCMV",
      publisher: { "@id": ORG_ID },
      inLanguage: "en-IN",
    },
  ]);
}

/**
 * Everything a page says about itself: the page, its breadcrumb trail, and where
 * they apply the service, the partner and the questions shown on the page.
 */
export function pageJsonLd({ path, title, description }: PageSeo) {
  const url = absolute(path);
  const trail = breadcrumbs(path);
  const questions = faqs[path];
  const group = serviceGroups.find((g) => g.services.some((s) => s.href === path));
  const member = teamPageContent.members.find((m) => path === `/team/${m.id}`);
  const image = shareImage(path);
  const nodes: object[] = [];

  const about = group ? `${url}#service` : member ? personId(member.id) : ORG_ID;
  nodes.push({
    "@type": pages[path].type ?? "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: title,
    description,
    isPartOf: { "@id": WEBSITE_ID },
    [member || group ? "mainEntity" : "about"]: { "@id": about },
    primaryImageOfPage: { "@type": "ImageObject", url: image.url, width: 1200, height: 630 },
    ...(trail.length > 1 && { breadcrumb: { "@id": `${url}#breadcrumb` } }),
    dateModified: LAST_UPDATED,
    inLanguage: "en-IN",
  });

  if (trail.length > 1) {
    nodes.push({
      "@type": "BreadcrumbList",
      "@id": `${url}#breadcrumb`,
      itemListElement: trail.map((c, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: c.name,
        item: absolute(c.path),
      })),
    });
  }

  if (group) {
    nodes.push({
      "@type": "Service",
      "@id": `${url}#service`,
      name: group.services.find((s) => s.href === path)!.label,
      serviceType: pages[path].label,
      category: group.title,
      description,
      url,
      image: image.url,
      provider: { "@id": ORG_ID },
      areaServed: [
        { "@type": "City", name: "Chennai" },
        { "@type": "Country", name: "India" },
      ],
    });
  }

  if (member) nodes.push(personNode(member));

  if (questions) {
    nodes.push({
      "@type": "FAQPage",
      "@id": `${url}#faq`,
      isPartOf: { "@id": `${url}#webpage` },
      mainEntity: questions.map((q) => ({
        "@type": "Question",
        name: q.question,
        acceptedAnswer: { "@type": "Answer", text: q.answer },
      })),
    });
  }

  return toJson(nodes);
}

const toJson = (nodes: object[]) => JSON.stringify({ "@context": "https://schema.org", "@graph": nodes });
