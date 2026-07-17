import express from "express";
import { getSeatsByEventId, holdSeat, checkout } from "./service";

const router = express.Router();

// GET /events/:id/seats
router.get("/events/:id/seats", async (req, res) => {
  const eventId = req.params.id;
  const seats = await getSeatsByEventId(eventId);
  console.log(seats);
  return res.status(200).json({ seats });
});

// POST /events/:id/seats/:seatId/hold
router.post("/events/:id/seats/:seatId/hold", async (req, res) => {
  const eventId = req.params.id;
  const seatId = req.params.seatId;
  const bookingId = await holdSeat(eventId, seatId);
  // bookingId is null, someone already holds this seat — respond 409
  if (bookingId === null) {
    res.status(409).send(`${seatId} is already booked`);
  }
  // seat is available and on hold now
  else {
    return res.status(201).json(bookingId);
  }
});

// POST /events/:id/checkout
router.post("/events/:id/checkout", async (req, res) => {
  const bookingId = req.params.id;

  const result = await checkout(bookingId);
  console.log({ result });
  res.status(200).send("Checkout initiated");
});

export default router;
