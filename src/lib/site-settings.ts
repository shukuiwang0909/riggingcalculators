/**
 * Shared build-time site settings for the static Astro site.
 *
 * Analytics is opt-in: the Plausible/Cloudflare script tag is only rendered
 * into the static HTML when `PUBLIC_ANALYTICS_DOMAIN` is set at build time.
 * No server route, D1 binding, or client fetch is involved.
 */

const rawDomain: unknown = import.meta.env.PUBLIC_ANALYTICS_DOMAIN;
const rawScriptSrc: unknown = import.meta.env.PUBLIC_ANALYTICS_SCRIPT_SRC;

const DEFAULT_ANALYTICS_SCRIPT_SRC = 'https://plausible.io/js/script.js';

function readString(value: unknown): string {
  return typeof value === 'string' ? value.trim() : '';
}

/** Normalize to the bare hostname the analytics provider expects in `data-domain`. */
function normalizeDomain(value: string): string {
  return value.replace(/^https?:\/\//i, '').replace(/\/+$/, '').trim();
}

/** Domain registered with the analytics provider, e.g. "riggingcalculators.com". Empty disables the tag. */
export const ANALYTICS_DOMAIN = normalizeDomain(readString(rawDomain));

/** Plausible-compatible script endpoint (override for a self-hosted Cloudflare deployment). */
export const ANALYTICS_SCRIPT_SRC =
  readString(rawScriptSrc) || DEFAULT_ANALYTICS_SCRIPT_SRC;

/** True when a domain is configured, so pages should emit the analytics tag. */
export const ANALYTICS_ENABLED = ANALYTICS_DOMAIN.length > 0;
