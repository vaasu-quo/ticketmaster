import { proxyActivities } from "@temporalio/workflow";
import type * as activities from "./activities";

const { chargePayment, confirmBooking, sendConfirmation } = proxyActivities<
  typeof activities
>({
  startToCloseTimeout: "1 minute",
});

type CheckoutWorkflowArgs = {
  bookingId: string;
};

export async function CheckoutWorkflow(args: CheckoutWorkflowArgs) {
  await chargePayment();

  await confirmBooking();

  await sendConfirmation(args.bookingId);
}
