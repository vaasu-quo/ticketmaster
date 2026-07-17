import { proxyActivities } from "@temporalio/workflow";
import type * as activities from "./activities";

const { chargePayment, confirmBooking, sendConfirmation } = proxyActivities<
  typeof activities
>({
  startToCloseTimeout: "1 minute",
});

type CheckoutWorkflowArgs = {
  eventId: string;
  seatId: string;
  reservationId: string;
};

export async function CheckoutWorkflow(args: CheckoutWorkflowArgs) {
  await chargePayment();

  // pass bookingId
  await confirmBooking();

  await sendConfirmation(args.eventId, args.seatId);
}
