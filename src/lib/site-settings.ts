/**
 * Shared build-time site settings for the static Astro site.
 *
 * Shipsite's analyticsTags value is the default below and can be replaced at
 * build time with a PUBLIC_ANALYTICS_TAGS JSON value. Vendor ids belong here,
 * never in pages or components.
 */

export interface AnalyticsTags {
  cloudflare?: string;
  plausible?: {
    src?: string;
    domain?: string;
  };
  ga4?: string;
  gtm?: string;
  clarity?: string;
}

const SITE_SETTINGS: { analyticsTags: AnalyticsTags } = {
  analyticsTags: {
    cloudflare: '0775f4d352964104afdc466f6f30d1a3',
    plausible: {
      src: 'https://plausible.shipsolo.io/js/script.js',
      domain: 'riggingcalculators.com',
    },
  },
};

function readString(value: unknown): string {
  return typeof value === 'string' ? value.trim() : '';
}

/** Normalize to the bare hostname analytics providers expect in data-domain. */
function normalizeDomain(value: string): string {
  return value.replace(/^https?:\/\//i, '').replace(/\/+$/, '').trim();
}

function normalizeAnalyticsTags(value: unknown): AnalyticsTags | undefined {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return undefined;

  const input = value as Record<string, unknown>;
  const plausibleInput = input.plausible && typeof input.plausible === 'object' && !Array.isArray(input.plausible)
    ? input.plausible as Record<string, unknown>
    : undefined;
  const plausibleSrc = readString(plausibleInput?.src);
  const plausibleDomain = normalizeDomain(readString(plausibleInput?.domain));

  return {
    cloudflare: readString(input.cloudflare) || undefined,
    plausible: plausibleSrc || plausibleDomain
      ? { src: plausibleSrc || undefined, domain: plausibleDomain || undefined }
      : undefined,
    ga4: readString(input.ga4) || undefined,
    gtm: readString(input.gtm) || undefined,
    clarity: readString(input.clarity) || undefined,
  };
}

function resolveAnalyticsTags(): AnalyticsTags | undefined {
  const override = readString(import.meta.env.PUBLIC_ANALYTICS_TAGS);
  if (!override) return SITE_SETTINGS.analyticsTags;

  try {
    return normalizeAnalyticsTags(JSON.parse(override));
  } catch {
    // An invalid build override must not accidentally enable analytics.
    return undefined;
  }
}

export const siteSettings: { analyticsTags?: AnalyticsTags } = {
  analyticsTags: resolveAnalyticsTags(),
};

/** The site's analyticsTags setting, after applying the build-time override. */
export const analyticsTags = siteSettings.analyticsTags;
export const ANALYTICS_TAGS = analyticsTags;

// Backwards-compatible derived exports for any existing settings consumers.
export const ANALYTICS_DOMAIN = analyticsTags?.plausible?.domain || '';
export const ANALYTICS_SCRIPT_SRC = analyticsTags?.plausible?.src || '';
export const ANALYTICS_ENABLED = Boolean(ANALYTICS_DOMAIN && ANALYTICS_SCRIPT_SRC);
