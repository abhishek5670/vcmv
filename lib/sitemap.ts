import { galleryPhotos } from "@/content/gallery-content";
import { LAST_UPDATED, pages } from "@/content/pages";
import { teamPageContent } from "@/content/team-content";
import { SITE_URL } from "@/lib/seo";

// /sitemap.xml is an index that points to three smaller sitemaps. They sit at the root
// because a sitemap may only list pages in its own folder or below it.

const paths = Object.keys(pages);
const isService = (path: string) => path === "/services" || path.startsWith("/services/");
const isTeam = (path: string) => path === "/team" || path.startsWith("/team/");

const sitemaps = {
  "sitemap-pages.xml": paths.filter((p) => !isService(p) && !isTeam(p)),
  "sitemap-services.xml": paths.filter(isService),
  "sitemap-team.xml": paths.filter(isTeam),
};

/** Photos worth finding in image search: the partners' portraits and the gallery. */
const images: Record<string, string[]> = {
  "/gallery": galleryPhotos.map((photo) => photo.src.src),
  ...Object.fromEntries(teamPageContent.members.map((m) => [`/team/${m.id}`, [m.image]])),
};

const absolute = (path: string) => new URL(path, SITE_URL).href.replaceAll("&", "&amp;").replace(/\/$/, "");

const xml = (body: string) =>
  new Response(`<?xml version="1.0" encoding="UTF-8"?>\n${body}\n`, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });

export function sitemapIndex() {
  const entries = Object.keys(sitemaps).map(
    (name) => `<sitemap><loc>${absolute(`/${name}`)}</loc><lastmod>${LAST_UPDATED}</lastmod></sitemap>`
  );
  return xml(`<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries.join("\n")}\n</sitemapindex>`);
}

export function sitemap(name: keyof typeof sitemaps) {
  const entries = sitemaps[name].map((path) => {
    const pictures = (images[path] ?? [])
      .map((src) => `<image:image><image:loc>${absolute(src)}</image:loc></image:image>`)
      .join("");
    return `<url><loc>${absolute(path)}</loc><lastmod>${LAST_UPDATED}</lastmod>${pictures}</url>`;
  });
  return xml(
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${entries.join("\n")}\n</urlset>`
  );
}
