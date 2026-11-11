import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import JsonLd from "@/components/JsonLd";
import ScrollProgress from "@/components/ScrollProgress";
import MobileActionBar from "@/components/MobileActionBar";
import "./globals.css";

const BASE_URL = "https://vcmv.in";

// Self-hosted at build time: no render-blocking request to Google Fonts,
// no layout shift (size-adjusted fallbacks).
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-cormorant-next",
});

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter-next",
});

export const viewport: Viewport = {
  themeColor: "#0E3B2E",
  colorScheme: "light",
};

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: "V C M V & Associates LLP — CA, Tax, Assurance & Business Advisory",
    template: "%s | V C M V & Associates LLP",
  },
  description:
    "V C M V & Associates LLP is a multidisciplinary firm of Chartered Accountants in Chennai specialising in Direct Tax, International Tax, Transfer Pricing, GST, Assurance, Forensic Audit, Business Valuation and Advisory.",
  keywords: [
    "Chartered Accountants Chennai",
    "CA Firm Chennai",
    "Tax Advisory Chennai",
    "International Tax",
    "Transfer Pricing India",
    "GST Consultants Chennai",
    "Assurance and Audit",
    "Business Advisory",
    "V C M V",
    "VCMV & Associates",
    "Nungambakkam CA Firm",
    "Big4 Alumni CA",
    "Forensic Audit Chennai",
    "Business Valuation India",
    "M&A Advisory India",
    "India Entry Strategy",
  ],
  authors: [{ name: "V C M V & Associates LLP", url: BASE_URL }],
  creator: "V C M V & Associates LLP",
  publisher: "V C M V & Associates LLP",
  // Favicon comes from app/favicon.ico (file convention).
  // Share image comes from app/opengraph-image.tsx (1200×630, applies site-wide).
  // Canonical URL, og:url and titles are set per page via lib/seo.ts —
  // a canonical here would be inherited by every page as the homepage URL.
  openGraph: {
    title: "V C M V & Associates LLP — CA, Tax, Assurance & Business Advisory",
    description:
      "Professional expertise. Practical thinking. Lasting value. Multidisciplinary CA firm founded by Big4 alumni in Chennai, India.",
    type: "website",
    siteName: "V C M V & Associates LLP",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
  },
  formatDetection: { telephone: false },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  category: "Finance & Legal Services",
};

// Comprehensive JSON-LD Schema for SEO, AEO, and GEO (Local & Answer Engines)
const organizationSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["AccountingService", "ProfessionalService"],
      "@id": `${BASE_URL}/#organization`,
      name: "V C M V & Associates LLP",
      alternateName: ["VCMV & Associates", "VCMV", "VCMV CA Firm Chennai"],
      legalName: "V C M V & Associates LLP",
      url: BASE_URL,
      logo: {
        "@type": "ImageObject",
        url: `${BASE_URL}/VCMV-white.png`,
        width: 2028,
        height: 384,
      },
      image: `${BASE_URL}/VCMV-white.png`,
      description:
        "V C M V & Associates LLP is a multidisciplinary Chartered Accountants firm founded by Big4 alumni in Chennai, India. Specialising in Direct Tax, International Tax, Transfer Pricing, GST, Assurance, Forensic Audit, Business Valuation, M&A, and India Entry Advisory.",
      address: {
        "@type": "PostalAddress",
        streetAddress:
          "Willingdon Crescent, 4th Floor, No. 6/2, Dr. S.S. Badrinath Road, Thousand Lights West, Nungambakkam",
        addressLocality: "Chennai",
        addressRegion: "Tamil Nadu",
        postalCode: "600006",
        addressCountry: "IN",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: 13.0604,
        longitude: 80.2496,
      },
      telephone: "+919962869428",
      email: "monish@vcmv.in",
      contactPoint: {
        "@type": "ContactPoint",
        telephone: "+919962869428",
        email: "monish@vcmv.in",
        contactType: "customer service",
        areaServed: "IN",
        availableLanguage: ["English"],
      },
      // TODO: add LinkedIn / Google Business Profile URLs here once available
      // sameAs: ["https://www.linkedin.com/company/…"],
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
          opens: "09:30",
          closes: "18:30",
        },
      ],
      priceRange: "$$",
      currenciesAccepted: "INR, USD, EUR, GBP, SGD, AED",
      paymentAccepted: "Bank Transfer, Wire Transfer, UPI, Credit Card, Cheque",
      areaServed: [
        { "@type": "City", name: "Chennai" },
        { "@type": "State", name: "Tamil Nadu" },
        { "@type": "Country", name: "India" },
        { "@type": "AdministrativeArea", name: "Global / Cross-Border" },
      ],
      founder: [
        {
          "@type": "Person",
          name: "Monish Gupta D",
          jobTitle: "Partner — GST & Assurance",
          alumniOf: "The Institute of Chartered Accountants of India (ICAI)",
          url: `${BASE_URL}/team/monish-gupta-d`,
        },
        {
          "@type": "Person",
          name: "Vinay Kumar Jain",
          jobTitle: "Partner — Direct Tax & Investment Advisory",
          alumniOf: "The Institute of Chartered Accountants of India (ICAI)",
          url: `${BASE_URL}/team/vinay-kumar-jain`,
        },
        {
          "@type": "Person",
          name: "Rakesh Kumar",
          jobTitle: "Partner — Audit & Forensic Advisory",
          alumniOf: "The Institute of Chartered Accountants of India (ICAI)",
          url: `${BASE_URL}/team/rakesh-kumar`,
        },
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Chartered Accountancy & Advisory Services",
        itemListElement: [
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Forensic Audit",
              url: `${BASE_URL}/services/forensic-audit`,
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Inventory Audit",
              url: `${BASE_URL}/services/inventory-audit`,
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "IPO Advisory",
              url: `${BASE_URL}/services/ipo-advisory`,
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "India Entry Strategies",
              url: `${BASE_URL}/services/india-entry`,
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Direct Tax Advisory",
              url: `${BASE_URL}/services/direct-tax`,
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "International Tax",
              url: `${BASE_URL}/services/international-tax`,
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Transfer Pricing",
              url: `${BASE_URL}/services/transfer-pricing`,
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "GST & Indirect Tax",
              url: `${BASE_URL}/services/gst-indirect-tax`,
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Assurance & Audit",
              url: `${BASE_URL}/services/assurance`,
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Tax Litigation",
              url: `${BASE_URL}/services/litigation`,
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Business Valuation",
              url: `${BASE_URL}/services/valuation`,
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Mergers & Acquisitions",
              url: `${BASE_URL}/services/mergers-acquisitions`,
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Taxation of Expatriates",
              url: `${BASE_URL}/services/expatriates`,
            },
          },
        ],
      },
    },
    {
      "@type": "WebSite",
      "@id": `${BASE_URL}/#website`,
      url: BASE_URL,
      name: "V C M V & Associates LLP",
      description: "Chartered Accountants, Tax & Business Advisory in Chennai, India",
      publisher: {
        "@id": `${BASE_URL}/#organization`,
      },
      inLanguage: "en-IN",
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en-IN"
      className={`${cormorant.variable} ${inter.variable} h-full antialiased`}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        {/* Hero and section photos are served from Unsplash */}
        <link rel="preconnect" href="https://images.unsplash.com" />
        {/* GEO — AI answer engine discovery */}
        <link rel="alternate" type="text/plain" href="/llms.txt" title="LLMs manifest" />
        <link rel="alternate" type="text/plain" href="/llms-full.txt" title="LLMs full content" />
        <JsonLd data={JSON.stringify(organizationSchema)} />
      </head>
      <body className="min-h-full flex flex-col">
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <ScrollProgress />
        {/* Theming option (commented out) */}
        {/* <ThemeProvider
          attribute="data-theme"
          defaultTheme="default"
          themes={["default", "green", "slate"]}
          disableTransitionOnChange
        > */}
          {children}
          <MobileActionBar />
          {/* <ThemeSwitcher />
        </ThemeProvider> */}
      </body>
    </html>
  );
}
