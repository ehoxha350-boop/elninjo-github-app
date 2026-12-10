-- GitHub App event tracking.
-- One row per webhook delivery, plus one row per installation.

CREATE TABLE IF NOT EXISTS github_events (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  delivery_id TEXT UNIQUE NOT NULL,      -- X-GitHub-Delivery: dedupes redeliveries
  event TEXT NOT NULL,                   -- X-GitHub-Event: push, pull_request, issues, installation, ping
  action TEXT,                           -- payload.action when the event has one
  installation_id INTEGER,               -- body.installation.id
  repository TEXT,                       -- body.repository.full_name
  sender TEXT,                           -- login of the GitHub user who triggered it
  status TEXT NOT NULL DEFAULT 'received', -- received | handled | failed
  error TEXT,                            -- failure message when status = 'failed'
  payload TEXT,                          -- raw webhook JSON
  received_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  processed_at TEXT
);

CREATE INDEX IF NOT EXISTS idx_github_events_received_at
  ON github_events (received_at DESC);

CREATE INDEX IF NOT EXISTS idx_github_events_event
  ON github_events (event, received_at DESC);

CREATE INDEX IF NOT EXISTS idx_github_events_repository
  ON github_events (repository, received_at DESC);

CREATE INDEX IF NOT EXISTS idx_github_events_installation
  ON github_events (installation_id);

CREATE TABLE IF NOT EXISTS github_installations (
  installation_id INTEGER PRIMARY KEY,
  account TEXT NOT NULL,                 -- body.installation.account.login
  account_type TEXT,                     -- User | Organization
  repository_selection TEXT,             -- all | selected
  status TEXT NOT NULL DEFAULT 'active', -- active | deleted
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  deleted_at TEXT
);
