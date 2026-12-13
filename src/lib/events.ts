/**
 * The site's measurement helper.
 *
 * Nothing else in the site posts to /api/_site/events: every browser event the
 * plan asks for goes through track() or trackPageView() here, once per
 * occurrence, never on page load for the key events.
 *
 * - The dev server sends nothing; a built site (preview and production) posts.
 * - The visit id (sid) exists only when the site measures by session
 *   (runtimePrivacy.analytics === "session") and the visitor agreed; the
 *   default, "aggregate", keeps nothing in the browser and sends an empty sid.
 * - A failed request never breaks the page.
 */

import { siteConfig } from "./site-config";

const EVENTS_ENDPOINT = "/api/_site/events";
const SESSION_STORAGE_KEY = "shipsite_sid";
const SESSION_TTL_MS = 30 * 60 * 1000;
const SESSION_ID_PATTERN = /^[0-9a-f]{16}$/;
const EVENT_NAME_PATTERN = /^[a-z][a-z0-9_]{1,39}$/;
const PROP_KEY_PATTERN = /^[a-z][a-z0-9_.-]{0,39}$/i;
const MAX_PROP_KEY_LENGTH = 40;
const MAX_PROP_STRING_LENGTH = 120;
const MAX_UTM_LENGTH = 120;

/** The site's measurement mode, as runtimePrivacy.analytics states it. */
export type MeasurementMode = "none" | "aggregate" | "session";

/** A few short scalars; never text the visitor typed, never an identifier. */
export type MeasurementProps = Record<string, string | number | boolean | null | undefined>;

interface MeasurementWindow extends Window {
  __shipsiteEvents?: Array<{ name: string; path: string; at: string }>;
  gtag?: (...args: unknown[]) => void;
  plausible?: (...args: unknown[]) => void;
  clarity?: (...args: unknown[]) => void;
}

let consentGranted = false;
let consentBound = false;
let lastPageViewPath = "";
let sidFallback = "";

function measurementWindow(): MeasurementWindow | null {
  return typeof window === "undefined" ? null : (window as MeasurementWindow);
}

function readConfiguredBuildEnv(): string {
  const processEnv =
    (globalThis as { process?: { env?: Record<string, string | undefined> } }).process?.env ?? {};
  const fromProcess =
    typeof processEnv.NEXT_PUBLIC_BUILD_ENV === "string" ? processEnv.NEXT_PUBLIC_BUILD_ENV.trim() : "";
  if (fromProcess) return fromProcess;
  try {
    const raw = import.meta.env.NEXT_PUBLIC_BUILD_ENV;
    return typeof raw === "string" ? raw.trim() : "";
  } catch {
    return "";
  }
}

/** The analytics platforms load only on a production build. */
export function analyticsTagsEnabled(): boolean {
  const configured = readConfiguredBuildEnv();
  if (configured) return configured === "production";
  return import.meta.env.PROD === true;
}

/** A built site reports; the dev server sends nothing. */
function isBuiltSite(): boolean {
  return import.meta.env.DEV !== true;
}

function measurementMode(): MeasurementMode {
  const config = siteConfig as unknown as { runtimePrivacy?: { analytics?: unknown } };
  const mode = config?.runtimePrivacy?.analytics;
  if (mode === "none" || mode === "session") return mode;
  return "aggregate";
}

function bindConsent(): void {
  if (consentBound) return;
  const win = measurementWindow();
  if (!win) return;
  consentBound = true;
  try {
    win.addEventListener("shipsite:analytics-consent", (event) => {
      consentGranted = (event as CustomEvent<unknown>).detail === true;
    });
  } catch {
    consentBound = false;
  }
}

/** The site's consent control calls this (session measurement only). */
export function allowMeasurement(enabled: boolean): void {
  consentGranted = enabled === true;
}

function createSid(): string {
  if (typeof crypto === "undefined" || typeof crypto.getRandomValues !== "function") return "";
  const bytes = new Uint8Array(8);
  crypto.getRandomValues(bytes);
  let hex = "";
  for (const byte of bytes) hex += byte.toString(16).padStart(2, "0");
  return SESSION_ID_PATTERN.test(hex) ? hex : "";
}

/** The visit id: session mode after consent only, never in aggregate. */
function currentSid(): string {
  if (measurementMode() !== "session" || !consentGranted) return "";
  const win = measurementWindow();
  if (!win) return "";
  try {
    const storage = win.sessionStorage;
    const now = Date.now();
    const raw = storage.getItem(SESSION_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as { id?: unknown; at?: unknown };
      const id = typeof parsed.id === "string" ? parsed.id : "";
      const at = typeof parsed.at === "number" ? parsed.at : 0;
      if (SESSION_ID_PATTERN.test(id) && now - at < SESSION_TTL_MS) {
        storage.setItem(SESSION_STORAGE_KEY, JSON.stringify({ id, at: now }));
        return id;
      }
    }
    const id = sidFallback || createSid();
    if (!id) return "";
    sidFallback = id;
    storage.setItem(SESSION_STORAGE_KEY, JSON.stringify({ id, at: now }));
    return id;
  } catch {
    return sidFallback;
  }
}

function currentPath(): string {
  const win = measurementWindow();
  if (!win) return "/";
  return win.location?.pathname || "/";
}

function normalizePath(path?: string): string {
  const value = typeof path === "string" ? path.trim() : "";
  if (!value) return currentPath();
  return value.startsWith("/") ? value : `/${value}`;
}

function navigationType(win: MeasurementWindow): string {
  try {
    const entries = win.performance?.getEntriesByType?.("navigation") as
      | PerformanceNavigationTiming[]
      | undefined;
    return entries?.[0]?.type || "navigate";
  } catch {
    return "navigate";
  }
}

function referrerHostname(win: MeasurementWindow): string {
  try {
    const referrer = win.document?.referrer || "";
    if (!referrer) return "";
    return new URL(referrer).hostname || "";
  } catch {
    return "";
  }
}

function utmSource(win: MeasurementWindow): string {
  try {
    const source = new URLSearchParams(win.location.search).get("utm_source");
    return source ? source.trim().slice(0, MAX_UTM_LENGTH) : "";
  } catch {
    return "";
  }
}

/** entrance: the referrer is empty or another host and the page was not reloaded. */
function entranceProps(win: MeasurementWindow): MeasurementProps | null {
  const referrerHost = referrerHostname(win);
  const host = win.location.hostname;
  if (navigationType(win) === "reload") return null;
  if (referrerHost && referrerHost === host) return null;

  const props: MeasurementProps = { entrance: true };
  if (referrerHost) props.referrer = referrerHost;
  const source = utmSource(win);
  if (source) props.utm_source = source;
  return props;
}

function sanitizeProps(props?: MeasurementProps): Record<string, string | number | boolean> {
  const result: Record<string, string | number | boolean> = {};
  if (!props) return result;

  for (const [rawKey, value] of Object.entries(props)) {
    const key = rawKey.trim();
    if (!key || key.length > MAX_PROP_KEY_LENGTH) continue;
    if (!PROP_KEY_PATTERN.test(key)) continue;
    const lowered = key.toLowerCase();
    if (lowered === "sid" || lowered === "attempt_id") continue;

    if (typeof value === "boolean") {
      result[key] = value;
      continue;
    }
    if (typeof value === "number") {
      if (Number.isFinite(value)) result[key] = value;
      continue;
    }
    if (typeof value === "string") {
      const text = value.trim();
      if (!text) continue;
      result[key] = text.length > MAX_PROP_STRING_LENGTH ? text.slice(0, MAX_PROP_STRING_LENGTH) : text;
    }
  }

  return result;
}

/** The in-page record, plus the analytics platforms the page loads (production only). */
function report(name: string, path: string, props?: MeasurementProps): void {
  const win = measurementWindow();
  if (!win) return;

  try {
    const list = win.__shipsiteEvents ?? (win.__shipsiteEvents = []);
    list.push({ name, path, at: new Date().toISOString() });
  } catch {
    // ignore
  }

  if (!analyticsTagsEnabled()) return;

  try {
    if (typeof win.gtag === "function") win.gtag("event", name, props ?? {});
    if (typeof win.plausible === "function") win.plausible(name, { props: props ?? {} });
    if (typeof win.clarity === "function") {
      win.clarity("event", name);
      win.clarity("set", "funnel_step", name);
    }
  } catch {
    // ignore
  }
}

function send(name: string, path: string, props?: MeasurementProps): void {
  const win = measurementWindow();
  if (!win) return;
  if (typeof name !== "string" || !EVENT_NAME_PATTERN.test(name)) return;

  const mode = measurementMode();
  if (mode === "none") return;

  bindConsent();
  if (mode === "session" && !consentGranted) return;
  if (!isBuiltSite()) return;

  report(name, path, props);

  const body = JSON.stringify({
    name,
    path,
    props: sanitizeProps(props),
    sid: currentSid(),
  });

  try {
    void win
      .fetch(EVENTS_ENDPOINT, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body,
        keepalive: true,
        credentials: "omit",
        mode: "same-origin",
      })
      .catch(() => undefined);
  } catch {
    // A failed report must never break the page.
  }
}

/** Report one of the plan's events at the moment it actually happens. */
export function track(name: string, props?: MeasurementProps): void {
  if (typeof name !== "string") return;
  send(name.trim(), currentPath(), props);
}

/** Report this navigation's single page_view, with its entrance props. */
export function trackPageView(path?: string): void {
  const resolved = normalizePath(path);
  if (resolved === lastPageViewPath) return;
  lastPageViewPath = resolved;

  const win = measurementWindow();
  const props = win ? entranceProps(win) : null;
  send("page_view", resolved, props ?? undefined);
}
