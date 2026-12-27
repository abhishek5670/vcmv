import type { Metadata } from "next";
import { notFound } from "next/navigation";
import VCMVNavbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageMain from "@/components/PageMain";
import TeamMemberClient from "./TeamMemberClient";
import { teamPageContent, type TeamMember } from "@/content/team-content";
import JsonLd from "@/components/JsonLd";
import { buildMetadata, pageJsonLd } from "@/lib/seo";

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

function memberSeo(member: TeamMember) {
  const summary = snippet(member.summary);
  const tail = ` ${member.designation} at V C M V & Associates LLP, Chennai.`;
  return {
    path: `/team/${member.id}`,
    title: `${member.name} | ${member.focus} | V C M V`,
    description: summary.length + tail.length <= 160 ? summary + tail : summary,
    keywords: [
      member.name,
      member.focus,
      "Chartered Accountant Chennai",
      "V C M V Associates LLP",
      ...member.areasOfExpertise,
    ],
  };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const member = teamPageContent.members.find((m) => m.id === id);
  if (!member) return { title: "Team Member | V C M V" };
  return buildMetadata(memberSeo(member));
}

export default async function TeamMemberPage({ params }: Props) {
  const { id } = await params;
  const member = teamPageContent.members.find((m) => m.id === id);
  if (!member) notFound();
  const structuredData = pageJsonLd(memberSeo(member));

  return (
    <PageMain>
      <JsonLd data={structuredData} />
      <VCMVNavbar />
      <TeamMemberClient member={member} />
      <Footer />
    </PageMain>
  );
}
