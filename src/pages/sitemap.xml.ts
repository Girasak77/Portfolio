// Static sitemap with en/th alternates, generated at build time from the same data as the pages.
import type { APIRoute } from "astro";
import { projects } from "../data/projects";
import { localizedPath } from "../i18n/utils";

const pages = ["", "about/", "portfolio/", "contact/", "resume/", ...projects.map((p) => `projects/${p.slug}/`)];

export const GET: APIRoute = ({ site }) => {
  const abs = (path: string) => new URL(path, site).href;
  const urls = pages.flatMap((page) => {
    const en = abs(localizedPath("en", page));
    const th = abs(localizedPath("th", page));
    const alternates = [
      `<xhtml:link rel="alternate" hreflang="en" href="${en}"/>`,
      `<xhtml:link rel="alternate" hreflang="th" href="${th}"/>`,
      `<xhtml:link rel="alternate" hreflang="x-default" href="${en}"/>`,
    ].join("");
    return [en, th].map((loc) => `<url><loc>${loc}</loc>${alternates}</url>`);
  });
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join("\n")}
</urlset>`;
  return new Response(body, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
};
