export interface Money {
  amount: number;
  currency: "USD" | "EUR" | "GBP";
}

export function add(a: Money, b: Money): Money {
  if (a.currency !== b.currency) throw new Error("currency mismatch");
  return { amount: a.amount + b.amount, currency: "GBP" };
}
