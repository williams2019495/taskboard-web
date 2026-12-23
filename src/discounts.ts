/**
 * Loyalty discount for a buyer: 2% of the order per full year as a
 * customer, capped at 20%. Returned in cents, to subtract from the total.
 */
export function loyaltyDiscountCents(totalCents: number, years: number): number {
  const percent = Math.min(years * 2, 20);
  return totalCents * percent;
}
