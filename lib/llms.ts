import { aboutPageContent } from "@/content/about-content";
import { faqs } from "@/content/faq-content";
import { LAST_UPDATED, pages } from "@/content/pages";
import { serviceGroups, servicesOverviewContent } from "@/content/services-content";
import { introduction, teamPageContent } from "@/content/team-content";
import { SITE_NAME, SITE_URL } from "@/lib/seo";

// Plain-text summaries of the site for AI assistants, built from the same content
// as the pages, so they stay true when the site changes.

const summary =
  "V C M V & Associates LLP (VCMV) is a partner-led firm of Chartered Accountants in Chennai, India. It advises businesses on tax, GST, audit, forensic audit, valuation, transactions and entry into India. Its partners are CA Monish Gupta D, CA Vinay Kumar Jain and CA Rakesh Kumar.";

const contact = `- Office: Willingdon Crescent, 4th Floor, No. 6/2, Dr. S.S. Badrinath Road, Thousand Lights West, Nungambakkam, Chennai, Tamil Nadu 600 006, India
- Phone and WhatsApp: +91 99628 69428
- Email: monish@vcmv.in
- LinkedIn: https://www.linkedin.com/company/v-c-m-v-associates-llp/
- Hours: Monday to Friday, 9:30 am to 6:30 pm IST. Saturday by appointment.
- Page content last updated: ${LAST_UPDATED}`;

const describe = new Map(servicesOverviewContent.services.map((s) => [s.href, s.description]));
const url = (path: string) => `${SITE_URL}${path}`;

const otherPages = ["/about", "/team", "/insights", "/gallery", "/contact", "/privacy-policy", "/terms-of-use", "/disclaimer"]
  .map((path) => `- [${pages[path].label}](${url(path)})`)
  .join("\n");

/** Short index: llmstxt.org format. */
export function llmsIndex() {
  const services = serviceGroups
    .map(
      (g) =>
        `## ${g.title}\n\n${g.services.map((s) => `- [${s.label}](${url(s.href)}): ${describe.get(s.href)}`).join("\n")}`
    )
    .join("\n\n");
  const partners = teamPageContent.members
    .map((m) => `- [CA ${m.name}](${url(`/team/${m.id}`)}): ${introduction(m)} Focus: ${m.focus}.`)
    .join("\n");

  return `# ${SITE_NAME}

> ${summary}

${contact}

${services}

## Partners

${partners}

## Other pages

${otherPages}
- [Full text for AI assistants](${url("/llms-full.txt")})
`;
}

/** Longer version with partner profiles and every published answer. */
export function llmsFull() {
  const answers = (path: string) => (faqs[path] ?? []).map((f) => `**${f.question}**\n${f.answer}`).join("\n\n");
  const services = serviceGroups
    .map(
      (g) =>
        `## ${g.title}\n\n${g.intro}\n\n${g.services
          .map((s) => `### ${s.label}\n\n${url(s.href)}\n\n${describe.get(s.href)}\n\n${answers(s.href)}`)
          .join("\n\n")}`
    )
    .join("\n\n");
  const partners = teamPageContent.members
    .map(
      (m) => `### CA ${m.name}, ${m.designation}

${url(`/team/${m.id}`)}

${introduction(m)} ${m.summary}

- Focus: ${m.focus}
- Membership: ${m.icaiStatus}, Institute of Chartered Accountants of India
- Education: ${m.education.join("; ")}
- Experience: ${m.experience}
- Before V C M V: ${m.previousExperience}
- Expertise: ${m.areasOfExpertise.join(", ")}${
        m.industryExperience.length ? `\n- Industries: ${m.industryExperience.join(", ")}` : ""
      }
- Services: ${m.services.map((path) => pages[path].label).join(", ")}
- Contact: ${m.phone}, ${m.email}`
    )
    .join("\n\n");

  return `# ${SITE_NAME}

> ${summary}

${contact}

## About the firm

${aboutPageContent.story.paragraphs.join("\n\n")}

## Partners

${partners}

${services}

## Contacting the firm

${answers("/contact")}

## Other pages

${otherPages}

General information only, not professional advice. See ${url("/disclaimer")}.
`;
}
