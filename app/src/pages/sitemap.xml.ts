import type { APIRoute } from 'astro';
import { LOCALES, SITE } from '../config';
import { p, TOOL_PATHS, CHART_PATHS, BLOG_PATHS, LEGAL_PATHS } from '../i18n/paths';
import { SHACKLE_MODELS } from '../data/rigging';

export const prerender = true;

const SLING_LENGTH_GUIDE_PATH = '/en/guides/how-to-calculate-sling-length/';

function canonicalPaths(): string[] {
  const paths = new Set<string>();

  for (const lang of LOCALES) {
    // The root route (/) canonicalises to /en/; list the canonical URL only.
    paths.add(p(lang, '/'));
    for (const path of Object.values(TOOL_PATHS)) paths.add(p(lang, path));
    for (const path of Object.values(CHART_PATHS)) paths.add(p(lang, path));
    for (const path of Object.values(BLOG_PATHS)) paths.add(p(lang, path));
    for (const path of Object.values(LEGAL_PATHS)) paths.add(p(lang, path));
    for (const model of SHACKLE_MODELS) {
      paths.add(p(lang, `/crosby/${model.toLowerCase()}/`));
    }
  }

  paths.add(SLING_LENGTH_GUIDE_PATH);
  return [...paths].sort();
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export const GET: APIRoute = () => {
  const base = SITE.url.replace(/\/$/, '');
  const entries = canonicalPaths()
    .map((path) => `  <url>\n    <loc>${escapeXml(`${base}${path}`)}</loc>\n  </url>`)
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>\n`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
