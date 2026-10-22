CREATE TABLE IF NOT EXISTS collections (
  id   INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL UNIQUE
);

CREATE TABLE IF NOT EXISTS tokens (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  name          TEXT NOT NULL,
  key           TEXT NOT NULL UNIQUE,
  value         TEXT NOT NULL,
  text_color    TEXT NOT NULL DEFAULT 'black'
                CHECK (text_color IN ('black', 'white')),
  description   TEXT NOT NULL,
  collection_id INTEGER REFERENCES collections(id)
);
