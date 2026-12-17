export type BudgetTier = 'under-25' | 'under-50' | 'under-100' | '100-plus';

export interface PricedProtein {
  referencePrice: number;
  proteinPerServingG: number;
  servings: number;
}

const RANK: Record<BudgetTier, number> = {
  'under-25': 1,
  'under-50': 2,
  'under-100': 3,
  '100-plus': 4,
};

export function budgetTierLabel(tier: BudgetTier): string {
  switch (tier) {
    case 'under-25':
      return 'Under $25';
    case 'under-50':
      return 'Under $50';
    case 'under-100':
      return 'Under $100';
    case '100-plus':
      return '$100+';
  }
}

export function budgetTierFor(price: number): BudgetTier {
  if (price < 25) return 'under-25';
  if (price < 50) return 'under-50';
  if (price < 100) return 'under-100';
  return '100-plus';
}

/** Under $50 includes under $25. $100+ is only the top tier. */
export function inBudget(productTier: BudgetTier, ceiling: BudgetTier): boolean {
  if (ceiling === '100-plus') return productTier === '100-plus';
  return RANK[productTier] <= RANK[ceiling];
}

export function totalProteinG(item: PricedProtein): number {
  return item.proteinPerServingG * item.servings;
}

/** Reference price divided by total protein, times 100. Null for gear. */
export function costPer100gProtein(item: PricedProtein): number | null {
  const total = totalProteinG(item);
  if (total <= 0) return null;
  return (item.referencePrice / total) * 100;
}

export function costPerServing(item: PricedProtein): number | null {
  if (item.servings <= 0) return null;
  return item.referencePrice / item.servings;
}

export function formatMoney(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount);
}

export function formatPer100(amount: number | null): string {
  if (amount == null) return '—';
  return `${formatMoney(amount)} / 100g`;
}

export function formatAsOf(iso: string): string {
  const [year, month, day] = iso.split('-').map(Number);
  return new Date(Date.UTC(year, month - 1, day)).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

export function priceCaption(item: {
  referencePrice: number;
  priceAsOf: string;
  priceChecked: boolean;
}): string {
  const money = formatMoney(item.referencePrice);
  const date = formatAsOf(item.priceAsOf);
  if (item.priceChecked) {
    return `${money} as of ${date}. Checked against a public listing or price tracker. The cart can change the same day.`;
  }
  return `${money} planning price as of ${date}. Not confirmed on a live listing — check the page before you buy.`;
}
