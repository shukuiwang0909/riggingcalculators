import { analyticsTags } from './site-settings';

const CLOUDFLARE_BEACON_SRC = 'https://static.cloudflareinsights.com/beacon.min.js';

function escapeAttribute(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function javascriptString(value: string): string {
  return JSON.stringify(value)
    .replace(/</g, '\\u003c')
    .replace(/\u2028/g, '\\u2028')
    .replace(/\u2029/g, '\\u2029');
}

function inlineScript(source: string): string {
  return `<script is:inline>${source}</script>`;
}

function externalScript(src: string): string {
  return `<script is:inline async src="${escapeAttribute(src)}"></script>`;
}

/**
 * Render the configured vendor tags only for a production build.
 *
 * The returned markup is inserted with set:html by the shared layouts. Every
 * value is escaped for its HTML or JavaScript context.
 */
export function renderAnalyticsTags(): string {
  if (import.meta.env.PUBLIC_BUILD_ENV !== 'production' || !analyticsTags) return '';

  const scripts: string[] = [];
  const plausible = analyticsTags.plausible;

  if (plausible?.src && plausible.domain) {
    scripts.push(inlineScript(
      `(function(){var tag=document.createElement("script");` +
      `tag.defer=true;tag.src=${javascriptString(plausible.src)};` +
      `tag.setAttribute("data-domain",${javascriptString(plausible.domain)});` +
      `document.head.appendChild(tag);})();`,
    ));
  }

  if (analyticsTags.cloudflare) {
    const beaconConfig = JSON.stringify({ token: analyticsTags.cloudflare });
    scripts.push(
      `<script is:inline defer src="${CLOUDFLARE_BEACON_SRC}" ` +
      `data-cf-beacon="${escapeAttribute(beaconConfig)}"></script>`,
    );
  }

  if (analyticsTags.ga4) {
    scripts.push(inlineScript(
      `window.dataLayer=window.dataLayer||[];` +
      `window.gtag=window.gtag||function(){window.dataLayer.push(arguments);};` +
      `window.gtag("js",new Date());window.gtag("config",${javascriptString(analyticsTags.ga4)});`,
    ));
    scripts.push(externalScript(
      `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(analyticsTags.ga4)}`,
    ));
  }

  if (analyticsTags.gtm) {
    scripts.push(inlineScript(
      `window.dataLayer=window.dataLayer||[];` +
      `window.dataLayer.push({"gtm.start":new Date().getTime(),event:"gtm.js"});`,
    ));
    scripts.push(externalScript(
      `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(analyticsTags.gtm)}`,
    ));
  }

  if (analyticsTags.clarity) {
    scripts.push(inlineScript(
      `window.clarity=window.clarity||function(){` +
      `(window.clarity.q=window.clarity.q||[]).push(arguments);};`,
    ));
    scripts.push(externalScript(
      `https://www.clarity.ms/tag/${encodeURIComponent(analyticsTags.clarity)}`,
    ));
  }

  return scripts.join('\n');
}
