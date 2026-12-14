interface EventsDatabase {
  prepare(query: string): {
    bind(...values: unknown[]): {
      run(): Promise<unknown>;
    };
  };
}

interface EventsContext {
  request: Request;
  env: {
    DB: EventsDatabase;
  };
}

const EVENT_NAME_PATTERN = /^[a-z][a-z0-9_]{1,39}$/;
const SERVER_ONLY_EVENTS = new Set([
  'purchase',
  'refund',
  'checkout_started',
  'checkout_completed',
]);

function jsonResponse(body: Record<string, unknown>, status: number): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'content-type': 'application/json',
    },
  });
}

export async function onRequestPost({ request, env }: EventsContext): Promise<Response> {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return jsonResponse({ ok: false, error: 'Invalid JSON body' }, 400);
  }

  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return jsonResponse({ ok: false, error: 'Invalid JSON body' }, 400);
  }

  const payload = body as Record<string, unknown>;
  if (typeof payload.name !== 'string' || payload.name.trim().length === 0) {
    return jsonResponse({ ok: false, error: 'name must be a non-empty string' }, 400);
  }

  const name = payload.name.trim();
  if (!EVENT_NAME_PATTERN.test(name)) {
    return jsonResponse({ ok: false, error: 'Invalid event name' }, 400);
  }

  if (SERVER_ONLY_EVENTS.has(name)) {
    return jsonResponse({ ok: false, error: 'Event name is not accepted' }, 400);
  }

  const path = payload.path == null ? '/' : String(payload.path);
  const props = JSON.stringify(payload.props ?? {}) ?? '{}';
  const sid = payload.sid == null ? '' : String(payload.sid);
  const bytes = new Uint8Array(8);
  crypto.getRandomValues(bytes);
  const id = `evt_${Array.from(bytes, (byte) => byte.toString(16).padStart(2, '0')).join('')}`;
  const occurredAt = new Date().toISOString();

  try {
    await env.DB.prepare(
      'INSERT INTO shipsite_events (id, name, path, props, occurred_at, sid) VALUES (?, ?, ?, ?, ?, ?)',
    )
      .bind(id, name, path, props, occurredAt, sid)
      .run();
  } catch {
    return jsonResponse({ ok: false, error: 'Failed to store event' }, 500);
  }

  return jsonResponse({ ok: true, id }, 200);
}
