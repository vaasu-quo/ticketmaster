import { db } from "./db";
import { redis } from "./redis";
import { getTemporalClient } from "./temporal/client";
import { TASK_QUEUE_NAME } from "./temporal/shared";
import { CheckoutWorkflow } from "./temporal/workflows";
import { Booking, Seat } from "./types";

export function getSeatsByEventId(eventId: number): Promise<Seat[]> {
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

async function getSeatByEventId(
  eventId: number,
  seatId: number,
): Promise<Seat | undefined> {
  const seats = await getSeatsByEventId(eventId);
  const seat = seats.find(({ seat_number }) => {
    return Number(seat_number) === seatId;
  });
  return seat;
}

/**
 * @returns booking_id if seat was put on hold. null if seat is already booked
 */
export async function holdSeat(eventId: number, seatId: number) {
  const bookingId = crypto.randomUUID();

  // Query DB first
  const seat = await getSeatByEventId(eventId, seatId);
  if (seat?.status === "booked") {
    console.info("Seat booked in DB");
    return null;
  }

  // Place a lock in Redis
  const result = await redis.set(
    `seat:${eventId}:${seatId}`,
    bookingId,
    "PX",
    120000,
    "NX",
  );

  // Store booking log
  const CREATE_BOOKING = ` INSERT INTO bookings (booking_id, event_id, seat_id)
  VALUES (?, ?, ?);
`;

  db.run(CREATE_BOOKING, [bookingId, eventId, seatId], (err) => {
    if (err) {
      console.error(err);
    }
  });

  return result === null ? null : bookingId;
}

export async function bookSeat(eventId: number, seatId: number) {
  const BOOK_SEAT = `
    INSERT INTO seats (event_id, seat_number, status)
    VALUES (${eventId}, ${seatId}, 'booked');
  `;

  db.run(BOOK_SEAT);
}

export async function getBookings() {
  const GET_BOOKINGS = `SELECT * FROM bookings`;

  return new Promise<Booking | undefined>((resolve, reject) => {
    db.all(GET_BOOKINGS, [], (err: Error, row: Booking) => {
      if (err) {
        console.log(err);
        reject(err);
      } else {
        resolve(row);
      }
    });
  });
}

export async function getBookingById(bookingId: string): Promise<Booking> {
  const GET_BOOKING = `
    SELECT *
    FROM bookings
    WHERE booking_id = ?
  `;

  return new Promise<Booking>((resolve, reject) => {
    db.get(GET_BOOKING, [bookingId], (err, row: Booking) => {
      if (err) {
        console.error(err);
        reject(err);
      } else {
        resolve(row);
      }
    });
  });
}

export async function checkout(bookingId: string) {
  const workflowId = crypto.randomUUID();

  // Call temporal workflow
  await getTemporalClient().workflow.start(CheckoutWorkflow, {
    taskQueue: TASK_QUEUE_NAME,
    workflowId,
    args: [{ bookingId }],
  });

  return "ok";
}
