/**
 * POST /api/_site/events
 *
 * The site's own measurement sink. The live page posts one
 * { name, path, props, sid } object here (sendBeacon or keepalive fetch) and
 * the row lands in the D1 table `shipsite_events`, created by
 * migrations/0001_shipsite_events.sql and bound to this Worker as DB.
 *
 * Invariants of this handler:
 * - A POST is never answered with 405 or 404: it is 200 when stored, 202 when
 *   the request is accepted but dropped (rate limit, no database bound), and
 *   4xx for a body the route refuses.
 * - Payment facts are never written from a browser: purchase, refund,
 *   checkout_started and checkout_completed are refused with a 400 and stored
 *   nowhere (only the Worker's own code writes those, with "evs_" ids).
 * - Every value is bound as a parameter, and the only SQL target is the table
 *   `shipsite_events`.
 */

interface D1PreparedStatement {
  bind(...values: unknown[]): D1PreparedStatement;
  run(): Promise<unknown>;
}

interface D1Database {
  prepare(query: string): D1PreparedStatement;
}

interface ShipsiteEnv {
  DB?: D1Database;
}

interface PagesFunctionContext {
  request: Request;
  env: ShipsiteEnv;
  waitUntil?(promise: Promise<unknown>): void;
}

const MAX_BODY_BYTES = 8 * 1024;
const MAX_PATH_LENGTH = 512;
const MAX_PROP_KEYS = 24;
const MAX_PROP_KEY_LENGTH = 40;
const MAX_PROP_STRING_LENGTH = 120;

const RETENTION_MS = 90 * 24 * 60 * 60 * 1000;
const SWEEP_PROBABILITY = 0.02;

const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX_EVENTS = 240;

const EVENT_NAME_PATTERN = /^[a-z][a-z0-9_]{1,39}$/;
const VISIT_ID_PATTERN = /^[0-9a-f]{16}$/;
const PROP_KEY_PATTERN = /^[a-z][a-z0-9_.-]{0,39}$/i;

/** The events the page may report (page_view plus the plan's browser events). */
const ALLOWED_EVENTS = new Set<string>([
  'page_view',
  'task_start',
  'task_complete',
  'task_error',
  'task_job',
  'export',
  'cta_click',
  'paywall_shown',
  'first_paid_use',
  'calculator_start',
  'calculator_result',
  'calculator_failure',
  'calculator_print_export',
]);

/** Written only by the Worker's own code with an "evs_" id, never by a browser. */
const SERVER_ONLY_EVENTS = new Set<string>([
  'purchase',
  'refund',
  'checkout_started',
  'checkout_completed',
]);

/** Identifiers that belong in their own column (or nowhere), never in props. */
const DROPPED_PROP_KEYS = new Set<string>(['sid', 'attempt_id']);

const rateBuckets = new Map<string, { count: number; resetAt: number }>();

function jsonResponse(body: Record<string, unknown>, status: number): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'no-store',
    },
  });
}

function createEventId(): string {
  const bytes = new Uint8Array(8);
  crypto.getRandomValues(bytes);
  let hex = '';
  for (const byte of bytes) hex += byte.toString(16).padStart(2, '0');
  return `evt_${hex}`;
}

function isRateLimited(visitorKey: string): boolean {
  const now = Date.now();
  if (rateBuckets.size > 5000) rateBuckets.clear();

  const bucket = rateBuckets.get(visitorKey);
  if (!bucket || bucket.resetAt <= now) {
    rateBuckets.set(visitorKey, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }

  bucket.count += 1;
  return bucket.count > RATE_LIMIT_MAX_EVENTS;
}

/** Keep only a few short scalars; never nested objects, never identifiers. */
function sanitizeProps(
  value: unknown,
  probe: boolean,
): Record<string, string | number | boolean> | null {
  const result: Record<string, string | number | boolean> = {};

  if (value && typeof value === 'object' && !Array.isArray(value)) {
    let kept = 0;
    for (const [rawKey, rawValue] of Object.entries(value as Record<string, unknown>)) {
      if (kept >= MAX_PROP_KEYS) break;

      const key = rawKey.trim();
      if (!key || key.length > MAX_PROP_KEY_LENGTH) continue;
      if (!PROP_KEY_PATTERN.test(key)) continue;
      if (DROPPED_PROP_KEYS.has(key.toLowerCase())) continue;

      if (typeof rawValue === 'boolean') {
        result[key] = rawValue;
        kept += 1;
        continue;
      }

      if (typeof rawValue === 'number') {
        if (Number.isFinite(rawValue)) {
          result[key] = rawValue;
          kept += 1;
        }
        continue;
      }

      if (typeof rawValue === 'string') {
        const text = rawValue.trim();
        if (!text) continue;
        result[key] = text.length > MAX_PROP_STRING_LENGTH
          ? text.slice(0, MAX_PROP_STRING_LENGTH)
          : text;
        kept += 1;
      }
    }
  }

  if (probe && result.probe === undefined) result.probe = 1;

  return Object.keys(result).length > 0 ? result : null;
}

function scheduleRetentionSweep(
  context: PagesFunctionContext,
  db: D1Database,
): void {
  if (Math.random() > SWEEP_PROBABILITY) return;

  const cutoff = new Date(Date.now() - RETENTION_MS).toISOString();
  const sweep = db
    .prepare('DELETE FROM shipsite_events WHERE occurred_at < ?')
    .bind(cutoff)
    .run()
    .catch(() => undefined);

  if (typeof context.waitUntil === 'function') {
    context.waitUntil(sweep);
  }
}

export async function onRequestPost(context: PagesFunctionContext): Promise<Response> {
  const { request, env } = context;

  let raw = '';
  try {
    raw = await request.text();
  } catch {
    return jsonResponse({ ok: false, error: 'invalid_body' }, 400);
  }

  if (raw.length > MAX_BODY_BYTES) {
    return jsonResponse({ ok: false, error: 'payload_too_large' }, 413);
  }

  let parsed: unknown = null;
  if (raw.trim()) {
    try {
      parsed = JSON.parse(raw);
    } catch {
      return jsonResponse({ ok: false, error: 'invalid_json' }, 400);
    }
  }

  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
    return jsonResponse({ ok: false, error: 'invalid_body' }, 400);
  }

  const record = parsed as Record<string, unknown>;

  const name = typeof record.name === 'string' ? record.name.trim() : '';
  if (!name || !EVENT_NAME_PATTERN.test(name)) {
    return jsonResponse({ ok: false, error: 'invalid_name' }, 400);
  }
  if (SERVER_ONLY_EVENTS.has(name)) {
    return jsonResponse({ ok: false, error: 'server_only_event' }, 400);
  }
  if (!ALLOWED_EVENTS.has(name)) {
    return jsonResponse({ ok: false, error: 'unknown_event' }, 400);
  }

  const rawPath = typeof record.path === 'string' ? record.path.trim() : '';
  const path = rawPath ? rawPath.slice(0, MAX_PATH_LENGTH) : '/';

  const probe = request.headers.get('x-shipsite-probe') !== null;
  const props = sanitizeProps(record.props, probe);
  const propsJson = props ? JSON.stringify(props) : null;

  const rawSid = typeof record.sid === 'string' ? record.sid.trim().toLowerCase() : '';
  const sid = VISIT_ID_PATTERN.test(rawSid) ? rawSid : '';

  const visitorKey = (request.headers.get('x-shipsite-qa-visit')
    || request.headers.get('cf-connecting-ip')
    || '').trim();
  if (visitorKey && isRateLimited(visitorKey)) {
    return jsonResponse({ ok: true, stored: false, reason: 'rate_limited' }, 202);
  }

  const db = env?.DB;
  if (!db) {
    // The deploy binds DB; until then the route still answers (never 405/404).
    console.warn('[shipsite-events] no D1 binding named DB on this deployment');
    return jsonResponse({ ok: true, stored: false, reason: 'no_database' }, 202);
  }

  const id = createEventId();
  const occurredAt = new Date().toISOString();

  try {
    await db
      .prepare(
        'INSERT INTO shipsite_events (id, name, path, props, occurred_at, sid) VALUES (?, ?, ?, ?, ?, ?)',
      )
      .bind(id, name, path, propsJson, occurredAt, sid)
      .run();
  } catch (error) {
    console.error('[shipsite-events] insert failed', error);
    return jsonResponse({ ok: false, error: 'store_failed' }, 500);
  }

  scheduleRetentionSweep(context, db);

  return jsonResponse({ ok: true, stored: true, id }, 200);
}
