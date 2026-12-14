/**
 * Shared build-time measurement settings for the static Astro site.
 *
 * These values are rendered directly into each layout's HTML. No environment
 * variables, server routes, or client-side event posting are involved.
 */

export const PLAUSIBLE_SCRIPT_SRC = 'https://plausible.shipsolo.io/js/script.js';
export const PLAUSIBLE_DOMAIN = 'riggingcalculators.com';

export const CLOUDFLARE_BEACON_SRC = 'https://static.cloudflareinsights.com/beacon.min.js';
export const CLOUDFLARE_BEACON_TOKEN = '0775f4d352964104afdc466f6f30d1a3';
export const CLOUDFLARE_BEACON_CONFIG = JSON.stringify({
  token: CLOUDFLARE_BEACON_TOKEN,
});
