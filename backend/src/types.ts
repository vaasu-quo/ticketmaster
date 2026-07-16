export interface Event {
  id: number;
  name: string;
  venue: string;
  starts_at: string;
}

export interface Seat {
  id: number;
  event_id: number;
  seat_number: string;
  status: "available" | "booked";
}

export interface Booking {
  id: number;
  event_id: number;
  user_id: string;
  status: "pending" | "confirmed" | "failed";
  created_at: string;
}
