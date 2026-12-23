import { loyaltyDiscountCents } from "./discounts";

export interface CheckoutOrder {
  totalCents: number;
}

/** What a returning buyer pays at checkout, after their loyalty discount. */
export function checkoutTotalCents(order: CheckoutOrder, buyerYears: number): number {
  return order.totalCents - loyaltyDiscountCents(order.totalCents, buyerYears);
}
