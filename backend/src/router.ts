import express from "express";
import { getSeatsByEventId, holdSeat } from "./service";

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
  const result = await holdSeat(eventId, seatId);
  // result is null, someone already holds it — respond 409
  if (result === null) {
    res.status(409).send(`${seatId} is already booked`);
  }
  // seat is available and on hold now
  else {
    console.log(result);
    return res.status(200).json({ status: "ok" });
  }
});

export default router;
