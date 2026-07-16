import express from "express";

const router = express.Router();

// GET /events/:id/seats
router.get("/events/:id/seats", (req, res) => {
  const eventId = req.params.id;
  console.log("GET /events", eventId);
  return res.status(200).json({ status: "ok" });
});

// POST /events/:id/seats/:seatId/hold
router.post("/events/:id/seats/:seatId/hold", (req, res) => {
  const eventId = req.params.id;
  const seatId = req.params.seatId;
  console.log("POST /events", req.query);
  return res.status(200).json({ status: "ok" });
});

export default router;
