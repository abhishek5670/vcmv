import type { Metadata } from "next";
import { notFound } from "next/navigation";
import VCMVNavbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import TeamMemberClient from "./TeamMemberClient";
import { teamPageContent } from "@/content/team-content";
import JsonLd from "@/components/JsonLd";
import {
  ORG_ID,
  SITE_URL,
  breadcrumbSchema,
  buildMetadata,
  jsonLd,
} from "@/lib/seo";

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return teamPageContent.members.map((m) => ({ id: m.id }));
}

/** Whole sentences up to ~158 chars, so search snippets aren't cut mid-word. */
function snippet(text: string, max = 158) {
  if (text.length <= max) return text;
  let out = "";
  for (const s of text.match(/[^.!?]+[.!?]+(\s|$)/g) ?? []) {
    if ((out + s).trim().length > max) break;
    out += s;
  }
  out = out.trim();
  return out || `${text.slice(0, max - 1).replace(/\s+\S*$/, "")}…`;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const member = teamPageContent.members.find((m) => m.id === id);
  if (!member) return { title: "Team Member | V C M V" };

  const metadata = buildMetadata({
    title: `${member.name} | ${member.focus} | VCMV`,
    description: (() => {
      const s = snippet(member.summary);
      const tail = ` ${member.designation} at VCMV & Associates LLP, Chennai.`;
      return s.length + tail.length <= 160 ? s + tail : s;
    })(),
    path: `/team/${member.id}`,
    ogType: "profile",
    keywords: [
      member.name,
      member.focus,
      "Chartered Accountant Chennai",
      "V C M V Associates LLP",
      ...member.areasOfExpertise,
    ],
  });
  return {
    ...metadata,
    openGraph: {
      ...metadata.openGraph,
      images: [{ url: member.image, alt: member.name }],
    },
  };
}

export default async function TeamMemberPage({ params }: Props) {
  const { id } = await params;
  const member = teamPageContent.members.find((m) => m.id === id);
  if (!member) notFound();

  const path = `/team/${member.id}`;
  const structuredData = jsonLd(
    {
      "@type": "Person",
      "@id": `${SITE_URL}${path}#person`,
      name: member.name,
      jobTitle: `${member.designation} — ${member.focus}`,
      description: member.summary,
      image: `${SITE_URL}${member.image}`,
      url: `${SITE_URL}${path}`,
      email: `mailto:${member.email}`,
      worksFor: { "@id": ORG_ID },
      knowsAbout: member.areasOfExpertise,
      hasCredential: {
        "@type": "EducationalOccupationalCredential",
        name: member.icaiStatus,
        recognizedBy: {
          "@type": "Organization",
          name: "The Institute of Chartered Accountants of India",
        },
      },
    },
    breadcrumbSchema([
      { name: "Team", path: "/team" },
      { name: member.name, path },
    ])
  );

  return (
    <main id="main-content">
      <JsonLd data={structuredData} />
      <VCMVNavbar />
      <TeamMemberClient member={member} />
      <Footer />
    </main>
  );
}
