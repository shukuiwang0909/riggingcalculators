/**
 * POST /api/_site/events
 *
 * Pages Function that accepts the measurement kit's single event payload
 * ({ name, path, props, sid }), validates it and inserts exactly one row
 * into the site's D1 `shipsite_events` table through the Worker's DB binding.
 *
 * It never runs cleanup, deletion or any other side effect beyond the insert.
 * Any method other than POST is answered with an explicit 405.
 */

const EVENT_NAME_PATTERN = /^[a-z][a-z0-9_]{1,39}$/;
const SID_PATTERN = /^[0-9a-zA-Z_-]{1,64}$/;
const PROP_KEY_PATTERN = /^[a-z0-9_]{1,40}$/;

/** Payment and checkout events are written by the Worker only. */
const WORKER_ONLY_EVENTS = new Set([
  'purchase',
  'refund',
  'paid_task',
  'checkout_started',
  'checkout_completed',
  'checkout_error',
]);

/** Headers carried by Shipsite's own probes and QA visits. */
const PROBE_HEADERS = ['x-shipsite-probe', 'x-shipsite-qa-visit'] as const;

const MAX_BODY_BYTES = 16 * 1024;
const MAX_PATH_LENGTH = 512;
const MAX_PROPS_ENTRIES = 24;
const MAX_PROP_STRING_LENGTH = 200;

interface D1PreparedStatementLike {
  bind(...values: unknown[]): D1PreparedStatementLike;
  run(): Promise<unknown>;
}

interface D1DatabaseLike {
  prepare(query: string): D1PreparedStatementLike;
}

interface PagesContextLike {
  request: Request;
  env?: Record<string, unknown> & { DB?: D1DatabaseLike };
}

type EventProps = Record<string, string | number | boolean>;

interface ValidEvent {
  name: string;
  path: string | null;
  props: EventProps;
  sid: string | null;
}

type ParseResult =
  | { ok: true; value: ValidEvent }
  | { ok: false; response: Response };

function jsonResponse(body: unknown, status: number): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'no-store',
    },
  });
}

function failure(status: number, error: string): Response {
  return jsonResponse({ ok: false, error }, status);
}

function randomHex(length: number): string {
  const bytes = new Uint8Array(Math.ceil(length / 2));
  crypto.getRandomValues(bytes);
  let hex = '';
  for (let index = 0; index < bytes.length; index += 1) {
    hex += bytes[index].toString(16).padStart(2, '0');
  }
  return hex.slice(0, length);
}

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function normalizePath(value: unknown): string | null | undefined {
  if (value === undefined || value === null) return null;
  if (typeof value !== 'string') return undefined;
  // Drop any query string or fragment; the stored path is the page only.
  let path = value.split('#')[0].split('?')[0].trim();
  if (!path) return null;
  if (!path.startsWith('/')) path = `/${path}`;
  if (path.length > MAX_PATH_LENGTH) path = path.slice(0, MAX_PATH_LENGTH);
  return path;
}

function normalizeProps(value: unknown): EventProps | undefined {
  if (value === undefined || value === null) return {};

  // The kit sends an object; a pre-serialized JSON object is tolerated too.
  if (typeof value === 'string') {
    const trimmed = value.trim();
    if (!trimmed) return {};
    try {
      return normalizeProps(JSON.parse(trimmed));
    } catch {
      return undefined;
    }
  }

  if (!isPlainObject(value)) return undefined;

  const props: EventProps = {};
  let count = 0;
  for (const [key, raw] of Object.entries(value)) {
    if (count >= MAX_PROPS_ENTRIES) break;
    if (!PROP_KEY_PATTERN.test(key)) continue;
    if (typeof raw === 'string') {
      props[key] = raw.length > MAX_PROP_STRING_LENGTH ? raw.slice(0, MAX_PROP_STRING_LENGTH) : raw;
    } else if (typeof raw === 'number') {
      if (!Number.isFinite(raw)) continue;
      props[key] = raw;
    } else if (typeof raw === 'boolean') {
      props[key] = raw;
    } else {
      continue;
    }
    count += 1;
  }
  return props;
}

function normalizeSid(value: unknown): string | null {
  if (typeof value !== 'string') return null;
  const sid = value.trim();
  if (sid === '') return null;
  // Keep the visit id as the page sent it; anything that is not a short plain
  // token is dropped instead of refusing the whole event.
  return SID_PATTERN.test(sid) ? sid : null;
}

function requestCarriesProbe(request: Request | undefined): boolean {
  const headers = request?.headers;
  if (!headers || typeof headers.get !== 'function') return false;
  for (const header of PROBE_HEADERS) {
    const value = headers.get(header);
    if (value === null) continue;
    const trimmed = value.trim().toLowerCase();
    if (trimmed === '' || trimmed === '0' || trimmed === 'false') continue;
    return true;
  }
  return false;
}

function parseEvent(raw: unknown, isProbe = false): ParseResult {
  if (!isPlainObject(raw)) {
    return { ok: false, response: failure(400, 'invalid_payload') };
  }

  const { name, path, props, sid } = raw;

  if (typeof name !== 'string' || !EVENT_NAME_PATTERN.test(name)) {
    return { ok: false, response: failure(400, 'invalid_name') };
  }
  if (WORKER_ONLY_EVENTS.has(name)) {
    return { ok: false, response: failure(400, 'reserved_event') };
  }

  const normalizedPath = normalizePath(path);
  if (normalizedPath === undefined) {
    return { ok: false, response: failure(400, 'invalid_path') };
  }

  const normalizedProps = normalizeProps(props);
  if (normalizedProps === undefined) {
    return { ok: false, response: failure(400, 'invalid_props') };
  }

  const normalizedSid = normalizeSid(sid);
  // Automated check traffic (Shipsite probes and QA visits) is marked so it is
  // never counted as a real visitor, on preview and production alike.
  if (isProbe) normalizedProps.probe = 1;

  return {
    ok: true,
    value: {
      name,
      path: normalizedPath,
      props: normalizedProps,
      sid: normalizedSid,
    },
  };
}

export async function onRequestPost(context: PagesContextLike): Promise<Response> {
  const method = (context.request?.method || 'POST').toUpperCase();
  if (method !== 'POST') return methodNotAllowed();

  const db = context.env?.DB;
  if (!db || typeof db.prepare !== 'function') {
    return failure(503, 'events_unavailable');
  }

  const declaredLength = context.request.headers?.get?.('content-length');
  if (declaredLength) {
    const declared = Number(declaredLength);
    if (Number.isFinite(declared) && declared > MAX_BODY_BYTES) {
      return failure(413, 'payload_too_large');
    }
  }

  let text: string;
  try {
    text = await context.request.text();
  } catch {
    return failure(400, 'invalid_body');
  }

  if (text.length > MAX_BODY_BYTES) {
    return failure(413, 'payload_too_large');
  }
  if (!text.trim()) {
    return failure(400, 'invalid_json');
  }

  let parsedJson: unknown;
  try {
    parsedJson = JSON.parse(text);
  } catch {
    return failure(400, 'invalid_json');
  }

  const parsed = parseEvent(parsedJson, requestCarriesProbe(context.request));
  if (!parsed.ok) return parsed.response;

  const event = parsed.value;
  const id = `evt_${randomHex(16)}`;
  const occurredAt = new Date().toISOString();

  try {
    await db
      .prepare(
        'INSERT INTO shipsite_events (id, name, path, props, occurred_at, sid) VALUES (?, ?, ?, ?, ?, ?)',
      )
      .bind(id, event.name, event.path, JSON.stringify(event.props), occurredAt, event.sid)
      .run();
  } catch {
    // A missing table, missing migration or transient D1 failure is reported
    // as a controlled server error; nothing else is executed.
    return failure(503, 'events_unavailable');
  }

  return jsonResponse({ ok: true, id }, 200);
}

/**
 * Any method other than POST is refused with an explicit 405 so the host never
 * falls back to a static page route for this endpoint.
 */
export async function onRequest(context: PagesContextLike): Promise<Response> {
  const method = (context?.request?.method || 'GET').toUpperCase();
  if (method === 'POST') return onRequestPost(context);
  return methodNotAllowed();
}

function methodNotAllowed(): Response {
  const response = failure(405, 'method_not_allowed');
  response.headers.set('allow', 'POST');
  return response;
}
