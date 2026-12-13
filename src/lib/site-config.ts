/**
 * The site's own settings.
 *
 * This module is the single, authoritative place where this site's measurement
 * ids live (Shipsite does not manage a lib/site-config.json here). It stays
 * framework-agnostic — no DOM, no globals — so both the layout's analytics
 * component and the events helper can import it.
 */

export interface PlausibleTag {
  src: string;
  domain: string;
}

export interface AnalyticsTags {
  cloudflare: string;
  plausible?: PlausibleTag;
  gtm?: string;
  ga4?: string;
  clarity?: string;
}

export interface SiteConfig {
  analyticsTags: AnalyticsTags;
}

export const siteConfig: SiteConfig = {
  analyticsTags: {
    cloudflare: '0775f4d352964104afdc466f6f30d1a3',
    plausible: {
      src: 'https://plausible.shipsolo.io/js/script.js',
      domain: 'riggingcalculators.com',
    },
  },
};

export default siteConfig;
