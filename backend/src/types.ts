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
  booking_id: string;
  event_id: number;
  seat_id: number;
  created_at: string;
}
