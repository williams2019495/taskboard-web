import { cancellationRefund, type Order } from "./payouts";

export interface Payments {
  refund(orderId: string, cents: number): Promise<void>;
}

/** Cancels an order and refunds the buyer through the payment provider. */
export async function cancelOrder(order: Order, payments: Payments): Promise<{ id: string; refundedCents: number }> {
  const refundCents = cancellationRefund(order);
  await payments.refund(order.id, refundCents);
  return { id: order.id, refundedCents: refundCents };
}
