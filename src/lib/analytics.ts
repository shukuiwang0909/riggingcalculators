import {
  analyticsTags,
  siteEvents,
  SITE_EVENTS_ENDPOINT,
  type SiteEventName,
} from './site-settings';

export const CALCULATOR_EVENT_NAME = 'calculator-event';

export type CalculatorEventName =
  | 'calculator_start'
  | 'calculator_result'
  | 'calculator_failure'
  | 'calculator_print_export';

export type SerializableValue =
  | null
  | boolean
  | number
  | string
  | SerializableValue[]
  | { [key: string]: SerializableValue };

export type CalculatorEventData = Record<string, unknown>;

interface CalculatorEventBase<T extends CalculatorEventName> {
  event: T;
  timestamp: string;
  calculatorType: string;
  data?: Record<string, SerializableValue>;
}

export type CalculatorStartPayload = CalculatorEventBase<'calculator_start'>;
export type CalculatorResultPayload = CalculatorEventBase<'calculator_result'>;

export type CalculatorFailurePayload = CalculatorEventBase<'calculator_failure'> & {
  reason: string;
};

export type CalculatorPrintExportPayload = CalculatorEventBase<'calculator_print_export'> & {
  action: string;
};

export type CalculatorEventPayload =
  | CalculatorStartPayload
  | CalculatorResultPayload
  | CalculatorFailurePayload
  | CalculatorPrintExportPayload;

function normalizeCalculatorType(calculatorType: string): string {
  return calculatorType.trim() || 'unknown';
}

function toSerializable(value: unknown, ancestors = new WeakSet<object>()): SerializableValue | undefined {
  if (value === null) return null;
  if (typeof value === 'string' || typeof value === 'boolean') return value;
  if (typeof value === 'number') return Number.isFinite(value) ? value : null;
  if (typeof value === 'bigint') return value.toString();

  if (typeof value !== 'object' || ancestors.has(value)) return undefined;

  if (value instanceof Date) {
    return Number.isNaN(value.getTime()) ? null : value.toISOString();
  }

  ancestors.add(value);

  if (Array.isArray(value)) {
    const result = value.map((item) => toSerializable(item, ancestors) ?? null);
    ancestors.delete(value);
    return result;
  }

  const result: Record<string, SerializableValue> = {};
  for (const [key, item] of Object.entries(value)) {
    const serialized = toSerializable(item, ancestors);
    if (serialized !== undefined) result[key] = serialized;
  }
  ancestors.delete(value);
  return result;
}

export function normalizeFailureReason(reason: unknown): string {
  let text = '';

  if (reason instanceof Error) {
    text = reason.message;
  } else if (typeof reason === 'string' || typeof reason === 'number' || typeof reason === 'boolean') {
    text = String(reason);
  } else if (typeof reason === 'bigint') {
    text = reason.toString();
  } else if (reason && typeof reason === 'object') {
    const serialized = toSerializable(reason);
    if (serialized !== undefined) text = JSON.stringify(serialized);
  }

  return text.replace(/\s+/g, ' ').trim() || 'Calculation failed';
}

function shortFailureCode(reason: unknown): string {
  const text = normalizeFailureReason(reason).toLowerCase();

  if (/(no shackle|no match|not found|maximum wll|out of range)/.test(text)) return 'no_match';
  if (/(too large|too_large|size)/.test(text)) return 'too_large';
  if (/(unsupported|format)/.test(text)) return 'unsupported_format';
  if (/(timeout|timed out)/.test(text)) return 'timeout';
  if (/(load|input|required|fill|greater than zero|invalid|check)/.test(text)) return 'invalid_input';
  return 'calculation_error';
}

function buildPayload<T extends CalculatorEventName>(
  event: T,
  calculatorType: string,
  data?: CalculatorEventData,
): CalculatorEventBase<T> {
  const payload: CalculatorEventBase<T> = {
    event,
    timestamp: new Date().toISOString(),
    calculatorType: normalizeCalculatorType(calculatorType),
  };
  const serializedData = data ? toSerializable(data) : undefined;

  if (serializedData && typeof serializedData === 'object' && !Array.isArray(serializedData)) {
    payload.data = serializedData as Record<string, SerializableValue>;
  }

  return payload;
}

function publishPayload(payload: CalculatorEventPayload): CalculatorEventPayload {
  const browserWindow = (globalThis as typeof globalThis & {
    window?: Window & { dataLayer?: unknown[] };
  }).window;

  if (!browserWindow) return payload;

  try {
    const dataLayer = browserWindow.dataLayer ?? (browserWindow.dataLayer = []);
    if (typeof dataLayer.push === 'function') dataLayer.push(payload);
  } catch {
    // A locked-down browser host should not prevent calculator execution.
  }

  try {
    if (typeof browserWindow.CustomEvent === 'function') {
      browserWindow.dispatchEvent(new browserWindow.CustomEvent(CALCULATOR_EVENT_NAME, {
        bubbles: true,
        detail: payload,
      }));
    }
  } catch {
    // The serializable dataLayer payload remains available if events are unavailable.
  }

  return payload;
}

export function recordCalculationStart(
  calculatorType: string,
  data?: CalculatorEventData,
): CalculatorStartPayload {
  const payload = publishPayload(buildPayload('calculator_start', calculatorType, data));
  reportSiteEvent('task_start', { tool: normalizeCalculatorType(calculatorType) });
  return payload;
}

export function recordCalculationResult(
  calculatorType: string,
  data?: CalculatorEventData,
): CalculatorResultPayload {
  const payload = publishPayload(buildPayload('calculator_result', calculatorType, data));
  reportSiteEvent('task_complete', { tool: normalizeCalculatorType(calculatorType) });
  return payload;
}

export function recordCalculationFailure(
  calculatorType: string,
  reason?: unknown,
  data?: CalculatorEventData,
): CalculatorFailurePayload {
  const payload = publishPayload({
    ...buildPayload('calculator_failure', calculatorType, data),
    reason: normalizeFailureReason(reason),
  });
  reportSiteEvent('task_error', {
    tool: normalizeCalculatorType(calculatorType),
    reason: shortFailureCode(reason),
  });
  return payload;
}

export function recordPrintExport(
  calculatorType: string,
  action: 'print' | 'export' | string = 'print',
  data?: CalculatorEventData,
): CalculatorPrintExportPayload {
  const normalizedAction = action.trim() || 'print';
  const payload = publishPayload({
    ...buildPayload('calculator_print_export', calculatorType, data),
    action: normalizedAction,
  });
  reportSiteEvent('export', {
    tool: normalizeCalculatorType(calculatorType),
    action: normalizedAction,
  });
  return payload;
}

export type SiteEventProps = Record<string, unknown>;

let pageViewReported = false;

export interface SiteEventReport {
  name: SiteEventName;
  path: string;
  props: Record<string, string | number | boolean>;
  sid: string;
}

const SITE_EVENT_PROP_KEY_PATTERN = /^[a-z0-9_]{1,40}$/;
const SITE_EVENT_PROP_MAX_STRING_LENGTH = 200;
const SITE_EVENT_MAX_PROPS = 24;

function readMeasuredSiteSettings(): { endpoint: string; configured: boolean } {
  let endpoint = SITE_EVENTS_ENDPOINT;
  let configured = false;

  try {
    endpoint = siteEvents.endpoint || SITE_EVENTS_ENDPOINT;
    configured = Boolean(
      analyticsTags.ga4 ||
      analyticsTags.cloudflare ||
      analyticsTags.plausible?.domain,
    );
  } catch {
    configured = false;
  }

  return { endpoint, configured };
}

function currentPagePath(): string {
  try {
    const browserWindow = (globalThis as typeof globalThis & {
      window?: Window;
    }).window;
    const path = browserWindow?.location?.pathname;
    return path && path.startsWith('/') ? path : '/';
  } catch {
    return '/';
  }
}

function normalizeSiteEventProps(
  props: SiteEventProps | undefined,
): Record<string, string | number | boolean> {
  if (!props) return {};

  const normalized: Record<string, string | number | boolean> = {};
  let count = 0;

  try {
    for (const [key, value] of Object.entries(props)) {
      if (count >= SITE_EVENT_MAX_PROPS) break;
      if (!SITE_EVENT_PROP_KEY_PATTERN.test(key)) continue;

      if (typeof value === 'string') {
        normalized[key] = value.slice(0, SITE_EVENT_PROP_MAX_STRING_LENGTH);
      } else if (typeof value === 'number' && Number.isFinite(value)) {
        normalized[key] = value;
      } else if (typeof value === 'boolean') {
        normalized[key] = value;
      } else {
        continue;
      }

      count += 1;
    }
  } catch {
    return {};
  }

  return normalized;
}

/**
 * The one browser reporter for /api/_site/events.
 *
 * Call it only when the event actually happens (a real page view, task start,
 * task completion, task error, export, or CTA press). It never fires on module
 * load and never performs cleanup or deletion.
 */
export function reportSiteEvent(name: SiteEventName, props?: SiteEventProps): void {
  try {
    const settings = readMeasuredSiteSettings();
    if (!settings.configured) return;
    if (!siteEvents.events.includes(name)) return;
    if (name === 'page_view') {
      if (pageViewReported) return;
      pageViewReported = true;
    }

    const payload: SiteEventReport = {
      name,
      path: currentPagePath(),
      props: normalizeSiteEventProps(props),
      // Aggregate default: no visitor identifier and nothing persisted in the browser.
      sid: '',
    };
    const body = JSON.stringify(payload);

    const browserWindow = (globalThis as typeof globalThis & {
      window?: Window;
    }).window;
    const fetcher = (globalThis as typeof globalThis & {
      fetch?: typeof fetch;
    }).fetch ?? browserWindow?.fetch;

    if (typeof fetcher === 'function') {
      void fetcher(settings.endpoint, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body,
        credentials: 'same-origin',
        keepalive: true,
      }).catch(() => undefined);
      return;
    }

    const navigatorLike = (globalThis as typeof globalThis & {
      navigator?: Navigator;
    }).navigator ?? browserWindow?.navigator;
    if (navigatorLike && typeof navigatorLike.sendBeacon === 'function') {
      navigatorLike.sendBeacon(
        settings.endpoint,
        new Blob([body], { type: 'application/json' }),
      );
    }
  } catch {
    // Measurement must never break page rendering or calculator behavior.
  }
}
