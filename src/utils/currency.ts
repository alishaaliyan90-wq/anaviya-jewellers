export function formatPkr(amount: number): string {
  return `PKR ${amount.toLocaleString('en-PK')}`;
}

export function getDiscountPercent(pricePkr: number, oldPricePkr: number): number {
  if (oldPricePkr <= pricePkr) {
    return 0;
  }
  return Math.round(((oldPricePkr - pricePkr) / oldPricePkr) * 100);
}
