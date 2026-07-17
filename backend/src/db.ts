import { Database } from "sqlite3";

export const db = new Database("db.sqlite");

const CREATE_TABLE_EVENTS = `CREATE TABLE IF NOT EXISTS events (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  name       TEXT NOT NULL,
  venue      TEXT NOT NULL,
  starts_at  TEXT NOT NULL  -- ISO 8601 string, e.g. '2026-09-12T19:00:00Z'
)`;

const CREATE_TABLE_SEATS = `CREATE TABLE IF NOT EXISTS seats (
  id           INTEGER PRIMARY KEY AUTOINCREMENT,
  event_id     INTEGER NOT NULL REFERENCES events(id),
  seat_number  INTEGER NOT NULL,
  status       TEXT NOT NULL DEFAULT 'available'
               CHECK (status IN ('available', 'booked')),
  UNIQUE (event_id, seat_number)
);`;

const CREATE_TABLE_BOOKINGS = `CREATE TABLE IF NOT EXISTS bookings (
    booking_id TEXT PRIMARY KEY,
    event_id       INTEGER NOT NULL,
    seat_id        INTEGER NOT NULL,
    created_at     TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);`;

const CREATE_INDEX = `CREATE INDEX IF NOT EXISTS idx_seats_event ON seats(event_id);`;

db.on("open", () => {
  db.exec(CREATE_TABLE_EVENTS);
  db.exec(CREATE_TABLE_SEATS);
  db.exec(CREATE_TABLE_BOOKINGS);
  db.exec(CREATE_INDEX);
});
