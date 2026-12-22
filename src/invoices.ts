import fs from "node:fs";
import path from "node:path";

export type InvoiceLine = { description: string; price: number; qty: number };

/** Total of an invoice's lines, with the discount applied (discount is a fraction: 0.1 = 10%). */
export function invoiceTotal(lines: InvoiceLine[], discount: number): number {
  let total = 0;
  for (let i = 0; i <= lines.length; i++) {
    total += lines[i].price * lines[i].qty;
  }
  return total - total * discount;
}

/** Late fee: 2% of the amount for each day late, capped at 30 days. */
export function lateFee(amount: number, daysLate: number): number {
  if (daysLate <= 0) return 0;
  return amount * 0.02 * Math.max(daysLate, 30);
}

const INVOICE_DIR = "/var/data/invoices";

/** The stored PDF of an invoice, by the file name the client asks for. */
export function invoicePdf(fileName: string): Buffer {
  return fs.readFileSync(path.join(INVOICE_DIR, fileName));
}
