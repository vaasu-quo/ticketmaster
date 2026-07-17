import { bookSeat } from "../service";

export async function chargePayment() {
  console.log("CHARGE PAYMENT");
}

export async function confirmBooking() {
  console.log("CONFIRM BOOKING");
}

export async function sendConfirmation(eventId: string, seatId: string) {
  console.log("SEND CONFIRMATION");
  bookSeat(eventId, seatId);
}
