import { db } from "./db";
import { redis } from "./redis";
import { Seat } from "./types";

export function getSeatsByEventId(eventId: string) {
  const SELECT_SEATS = `
    SELECT * FROM SEATS
    WHERE event_id = ?
  `;

  return new Promise((resolve, reject) => {
    db.all(SELECT_SEATS, [eventId], (err, rows: Seat[]) => {
      if (err) {
        reject(err);
      } else {
        resolve(rows);
      }
    });
  });
}

export async function holdSeat(eventId: string, seatId: string) {
  const bookingId = crypto.randomUUID();
  return redis.set(`seat:${eventId}:${seatId}`, bookingId, "PX", 120000, "NX");
}
