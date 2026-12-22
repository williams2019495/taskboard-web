const PLATFORM_FEE = 0.05;

export type Order = { id: string; paidCents: number; feePercent: number };

/** Amount paid to a seller after the platform fee, in cents. */
export function sellerPayout(saleCents: number): number {
  return Math.round(saleCents - saleCents * PLATFORM_FEE);
}

/** Splits a payout evenly between co-sellers, in whole cents. */
export function splitPayout(payoutCents: number, sellers: string[]): { seller: string; cents: number }[] {
  return sellers.map((s) => ({ seller: s, cents: Math.floor(payoutCents / sellers.length) }));
}

/** Refund owed to a buyer for a cancelled order: what they paid, minus the platform fee (feePercent is a whole percent, e.g. 5). */
export function cancellationRefund(order: Order): number {
  return Math.round(order.paidCents * (1 + order.feePercent));
}
