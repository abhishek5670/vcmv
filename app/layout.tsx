import type { Metadata, Viewport } from "next";
import { Anek_Latin, Hanken_Grotesk, Newsreader } from "next/font/google";
import JsonLd from "@/components/JsonLd";
import ScrollProgress from "@/components/ScrollProgress";
import MobileActionBar from "@/components/MobileActionBar";
import SmoothScroll from "@/components/SmoothScroll";
import { SITE_URL, shareImage, siteJsonLd } from "@/lib/seo";
import "./globals.css";


// Self-hosted at build time: no render-blocking request to Google Fonts,
// no layout shift (size-adjusted fallbacks).
// Anek Latin (Ek Type, Mumbai) for headings, set slightly wide via its width axis.
const anek = Anek_Latin({
  subsets: ["latin"],
  axes: ["wdth"],
  display: "swap",
  variable: "--font-heading-next",
});

const hanken = Hanken_Grotesk({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-body-next",
});

// Reading serif for lead paragraphs
const newsreader = Newsreader({
  subsets: ["latin"],
  axes: ["opsz"],
  display: "swap",
  variable: "--font-serif-next",
});

export const viewport: Viewport = {
  themeColor: "#0E3B2E",
  colorScheme: "light",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "V C M V & Associates LLP | Chartered Accountants in Chennai",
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
    "Forensic Audit Chennai",
    "Business Valuation India",
    "M&A Advisory India",
    "India Entry Strategy",
  ],
  authors: [{ name: "V C M V & Associates LLP", url: SITE_URL }],
  creator: "V C M V & Associates LLP",
  publisher: "V C M V & Associates LLP",
  // Favicon comes from app/favicon.ico (file convention).
  // Share images are drawn per page by app/og/[name]/route.tsx.
  // Canonical URL, og:url and titles are set per page via lib/seo.ts —
  // a canonical here would be inherited by every page as the homepage URL.
  openGraph: {
    title: "V C M V & Associates LLP | Chartered Accountants in Chennai",
    description:
      "Professional expertise. Practical thinking. Lasting value. Multidisciplinary CA firm in Chennai, India.",
    type: "website",
    siteName: "V C M V & Associates LLP",
    locale: "en_IN",
    images: [shareImage("/")],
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

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en-IN"
      className={`${anek.variable} ${hanken.variable} ${newsreader.variable} h-full antialiased`}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        {/* GEO — AI answer engine discovery */}
        <link rel="alternate" type="text/plain" href="/llms.txt" title="LLMs manifest" />
        <link rel="alternate" type="text/plain" href="/llms-full.txt" title="LLMs full content" />
        <JsonLd data={siteJsonLd()} />
      </head>
      <body className="min-h-full flex flex-col">
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <SmoothScroll />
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
