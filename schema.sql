CREATE TABLE IF NOT EXISTS visits (
 id INTEGER PRIMARY KEY AUTOINCREMENT,
 visitor_key TEXT NOT NULL,
 page TEXT NOT NULL,
 country TEXT NOT NULL DEFAULT 'Unknown',
 region TEXT NOT NULL DEFAULT '',
 device TEXT NOT NULL DEFAULT 'Unknown',
 referrer TEXT NOT NULL DEFAULT '',
 created_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_visits_created_at ON visits(created_at);
CREATE INDEX IF NOT EXISTS idx_visits_visitor_key ON visits(visitor_key);
CREATE TABLE IF NOT EXISTS wishes (
 id INTEGER PRIMARY KEY AUTOINCREMENT,
 name TEXT NOT NULL,
 message TEXT NOT NULL,
 approved INTEGER NOT NULL DEFAULT 0,
 created_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_wishes_created_at ON wishes(created_at);
