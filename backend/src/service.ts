import { db } from "./db";
import { redis } from "./redis";
import { getTemporalClient } from "./temporal/client";
import { TASK_QUEUE_NAME } from "./temporal/shared";
import { CheckoutWorkflow } from "./temporal/workflows";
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

  const result = await redis.set(
    `seat:${eventId}:${seatId}`,
    bookingId,
    "PX",
    120000,
    "NX",
  );

  return result === null ? null : bookingId;
}

export async function bookSeat(eventId: string, seatId: string) {
  const BOOK_SEAT = `
    INSERT INTO seats (event_id, seat_number, status)
    VALUES (${eventId}, ${seatId}, 'booked');
  `;

  db.run(BOOK_SEAT);
}

export async function checkout(reservationId: string) {
  const workflowId = crypto.randomUUID();

  // Call temporal workflow
  await getTemporalClient().workflow.start(CheckoutWorkflow, {
    taskQueue: TASK_QUEUE_NAME,
    workflowId,
    args: [{ reservationId }],
  });

  return "ok";
}
