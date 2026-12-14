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

type SiteEventName = 'page_view' | 'task_start' | 'task_complete' | 'task_error' | 'export';
type SiteEventProps = Record<string, SerializableValue>;

type AnalyticsWindow = Window & {
  dataLayer?: unknown[];
  __shipsitePageViewSent?: boolean;
};

const SESSION_ID_KEY = 'shipsite.events.sid';
const SESSION_ACTIVE_KEY = 'shipsite.events.active_at';
const SESSION_IDLE_MS = 30 * 60 * 1000;
let inMemorySessionId = '';

function getBrowserWindow(): AnalyticsWindow | undefined {
  return (globalThis as typeof globalThis & { window?: AnalyticsWindow }).window;
}

function createSessionId(browserWindow: AnalyticsWindow): string {
  const bytes = new Uint8Array(8);
  browserWindow.crypto.getRandomValues(bytes);
  return Array.from(bytes, (byte) => byte.toString(16).padStart(2, '0')).join('');
}

/** One visit id per tab, renewed after thirty minutes without an event. */
function getSessionId(browserWindow: AnalyticsWindow): string {
  const now = Date.now();

  try {
    const storedId = browserWindow.sessionStorage.getItem(SESSION_ID_KEY) || '';
    const lastActive = Number(browserWindow.sessionStorage.getItem(SESSION_ACTIVE_KEY));
    const expired = lastActive > 0 && now - lastActive > SESSION_IDLE_MS;
    const sid = /^[a-f0-9]{16}$/.test(storedId) && !expired
      ? storedId
      : createSessionId(browserWindow);

    browserWindow.sessionStorage.setItem(SESSION_ID_KEY, sid);
    browserWindow.sessionStorage.setItem(SESSION_ACTIVE_KEY, String(now));
    return sid;
  } catch {
    // A blocked sessionStorage must not interrupt the calculator itself.
    if (!inMemorySessionId) inMemorySessionId = createSessionId(browserWindow);
    return inMemorySessionId;
  }
}

function postSiteEvent(name: SiteEventName, props: SiteEventProps): void {
  const browserWindow = getBrowserWindow();
  if (!browserWindow || typeof browserWindow.fetch !== 'function') return;

  try {
    const request = browserWindow.fetch('/api/_site/events', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name,
        path: browserWindow.location.pathname,
        props,
        sid: getSessionId(browserWindow),
      }),
      credentials: 'same-origin',
      keepalive: true,
    });
    void request.catch(() => undefined);
  } catch {
    // Measurement is fire-and-forget and never blocks the visitor's action.
  }
}

function failureReasonCode(reason: string): string {
  const normalized = reason.toLowerCase();
  if (/greater than zero|check the calculator inputs|invalid|required/.test(normalized)) {
    return 'invalid_input';
  }
  if (/no shackle|maximum wll|out of range/.test(normalized)) return 'out_of_range';
  return 'calculation_failed';
}

function toSiteEvent(payload: CalculatorEventPayload): { name: SiteEventName; props: SiteEventProps } {
  const props: SiteEventProps = {
    ...(payload.data || {}),
    calculator: payload.calculatorType,
  };

  switch (payload.event) {
    case 'calculator_start':
      return { name: 'task_start', props };
    case 'calculator_result':
      return { name: 'task_complete', props };
    case 'calculator_failure':
      return { name: 'task_error', props: { ...props, reason: failureReasonCode(payload.reason) } };
    case 'calculator_print_export':
      return { name: 'export', props: { ...props, action: payload.action } };
  }
}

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
  const browserWindow = getBrowserWindow();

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

  // This is the only browser-to-site-events path for real calculator outcomes.
  const siteEvent = toSiteEvent(payload);
  postSiteEvent(siteEvent.name, siteEvent.props);

  return payload;
}

/** Report one page view per document load, including a genuine visit entrance. */
export function trackPageView(): void {
  const browserWindow = getBrowserWindow();
  if (!browserWindow || browserWindow.__shipsitePageViewSent) return;
  browserWindow.__shipsitePageViewSent = true;

  const props: SiteEventProps = {};

  try {
    const referrer = browserWindow.document.referrer;
    const referrerHost = referrer ? new URL(referrer).hostname : '';
    const externalReferrer = !referrerHost || referrerHost !== browserWindow.location.hostname;
    const navigation = browserWindow.performance.getEntriesByType('navigation')[0] as
      | PerformanceNavigationTiming
      | undefined;

    if (externalReferrer && navigation?.type !== 'reload') {
      props.entrance = true;
      if (referrerHost) props.referrer = referrerHost;
      const utmSource = new URLSearchParams(browserWindow.location.search).get('utm_source');
      if (utmSource) props.utm_source = utmSource.slice(0, 80);
    }
  } catch {
    // A page view remains an anonymous count if navigation metadata is unavailable.
  }

  postSiteEvent('page_view', props);
}

export function recordCalculationStart(
  calculatorType: string,
  data?: CalculatorEventData,
): CalculatorStartPayload {
  return publishPayload(buildPayload('calculator_start', calculatorType, data));
}

export function recordCalculationResult(
  calculatorType: string,
  data?: CalculatorEventData,
): CalculatorResultPayload {
  return publishPayload(buildPayload('calculator_result', calculatorType, data));
}

export function recordCalculationFailure(
  calculatorType: string,
  reason?: unknown,
  data?: CalculatorEventData,
): CalculatorFailurePayload {
  return publishPayload({
    ...buildPayload('calculator_failure', calculatorType, data),
    reason: normalizeFailureReason(reason),
  });
}

export function recordPrintExport(
  calculatorType: string,
  action: 'print' | 'export' | string = 'print',
  data?: CalculatorEventData,
): CalculatorPrintExportPayload {
  return publishPayload({
    ...buildPayload('calculator_print_export', calculatorType, data),
    action: action.trim() || 'print',
  });
}
