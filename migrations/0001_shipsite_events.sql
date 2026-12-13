-- shipsite_events
--
-- The site's own measurement table. Browser events come from the Pages
-- Function POST /api/_site/events (functions/api/_site/events.ts); the
-- Worker's payment routes write the server-only facts (purchase, refund,
-- checkout_started, checkout_completed) with an "evs_" id prefix.
-- Idempotent: safe to apply to a database that already has the table.

CREATE TABLE IF NOT EXISTS shipsite_events (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  path TEXT NOT NULL,
  props TEXT,
  occurred_at TEXT NOT NULL,
  sid TEXT NOT NULL DEFAULT ''
);

CREATE INDEX IF NOT EXISTS shipsite_events_occurred_at_idx
  ON shipsite_events (occurred_at);

CREATE INDEX IF NOT EXISTS shipsite_events_name_idx
  ON shipsite_events (name);
