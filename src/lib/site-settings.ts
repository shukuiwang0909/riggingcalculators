/**
 * Shared build-time measurement settings for the static Astro site.
 *
 * These values are rendered directly into each layout's HTML. No environment
 * variables, server routes, or client-side event posting are involved.
 */

export interface PlausibleAnalyticsTags {
  readonly src: string;
  readonly domain: string;
}

export interface AnalyticsTags {
  readonly ga4: string;
  readonly cloudflare: string;
  readonly plausible: PlausibleAnalyticsTags;
}

export const GA4_MEASUREMENT_ID = 'G-ML37SZQEZN';
export const PLAUSIBLE_SCRIPT_SRC = 'https://plausible.shipsolo.io/js/script.js';
export const PLAUSIBLE_DOMAIN = 'riggingcalculators.com';

export const CLOUDFLARE_BEACON_SRC = 'https://static.cloudflareinsights.com/beacon.min.js';
export const CLOUDFLARE_BEACON_TOKEN = '0775f4d352964104afdc466f6f30d1a3';
export const CLOUDFLARE_BEACON_CONFIG = JSON.stringify({
  token: CLOUDFLARE_BEACON_TOKEN,
});

export const analyticsTags: AnalyticsTags = {
  ga4: GA4_MEASUREMENT_ID,
  cloudflare: CLOUDFLARE_BEACON_TOKEN,
  plausible: {
    src: PLAUSIBLE_SCRIPT_SRC,
    domain: PLAUSIBLE_DOMAIN,
  },
};

export const ANALYTICS_TAGS = analyticsTags;

export const SITE_EVENTS_ENDPOINT = '/api/_site/events';

export const SITE_EVENT_NAMES = [
  'page_view',
  'task_start',
  'task_complete',
  'task_error',
  'export',
  'cta_click',
  'tool_job',
] as const;

export type SiteEventName = (typeof SITE_EVENT_NAMES)[number];

export interface SiteEventsConfig {
  readonly endpoint: string;
  readonly events: readonly SiteEventName[];
}

export const siteEvents: SiteEventsConfig = {
  endpoint: SITE_EVENTS_ENDPOINT,
  events: SITE_EVENT_NAMES,
};

export const SITE_EVENTS = siteEvents;
