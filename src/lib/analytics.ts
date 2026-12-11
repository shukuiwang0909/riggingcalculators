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
