import type { Metadata } from "next";
import { notFound } from "next/navigation";
import VCMVNavbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageMain from "@/components/PageMain";
import TeamMemberClient from "./TeamMemberClient";
import { introduction, teamPageContent, type TeamMember } from "@/content/team-content";
import JsonLd from "@/components/JsonLd";
import { buildMetadata, pageJsonLd } from "@/lib/seo";

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return teamPageContent.members.map((m) => ({ id: m.id }));
}

function memberSeo(member: TeamMember) {
  return {
    path: `/team/${member.id}`,
    title: `CA ${member.name}, Chartered Accountant, Chennai | V C M V`,
    description: `CA ${introduction(member)} ${member.focus}.`,
    keywords: [
      member.name,
      `CA ${member.name}`,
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
