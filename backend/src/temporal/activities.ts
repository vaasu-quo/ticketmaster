import { bookSeat, getBookingById } from "../service";

export async function chargePayment() {
  console.log("CHARGE PAYMENT");
}

export async function confirmBooking() {
  console.log("CONFIRM BOOKING");
}

export async function sendConfirmation(bookingId: string) {
  console.log("SEND CONFIRMATION");

  const booking = await getBookingById(bookingId);
  const { event_id, seat_id } = booking;
  bookSeat(event_id, seat_id);
}

// export async function ()
