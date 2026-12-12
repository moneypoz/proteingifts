import { bundles, heroBundle, type Bundle } from '../data/bundles';
import { guides } from '../data/guides';
import {
  products,
  type Category,
  type Product,
  type Recipient,
} from '../data/products';
import {
  costPer100gProtein,
  inBudget,
  totalProteinG,
  type BudgetTier,
} from '../lib/pricing';

export type FinderType = 'powders' | 'bars' | 'snacks' | 'rtd' | 'accessories';

const bySlug = new Map(products.map((product) => [product.slug, product]));

export function getProduct(slug: string): Product {
  const product = bySlug.get(slug);
  if (!product) throw new Error(`Unknown product slug: ${slug}`);
  return product;
}

export function finderType(category: Category): FinderType {
  if (category === 'whey' || category === 'plant' || category === 'collagen') return 'powders';
  if (category === 'bars') return 'bars';
  if (category === 'snacks') return 'snacks';
  if (category === 'rtd') return 'rtd';
  return 'accessories';
}

export const categoryLabel: Record<Category, string> = {
  whey: 'Whey',
  plant: 'Plant protein',
  collagen: 'Collagen',
  rtd: 'RTD shake',
  bars: 'Protein bar',
  snacks: 'Snack',
  accessories: 'Accessory',
};

export const recipientLabel: Record<Recipient, string> = {
  lifter: 'Lifter',
  her: 'For her',
  stocking: 'Stocking',
  vegan: 'Vegan',
  beginner: 'Beginner',
};

export function compareByValue(a: Product, b: Product): number {
  return compareCost(a, b, true);
}

export function compareByCost(a: Product, b: Product): number {
  return compareCost(a, b, false);
}

function compareCost(a: Product, b: Product, preferHigherProtein: boolean): number {
  const costA = costPer100gProtein(a);
  const costB = costPer100gProtein(b);
  if (costA == null && costB == null) return a.referencePrice - b.referencePrice;
  if (costA == null) return 1;
  if (costB == null) return -1;
  if (costA !== costB) return costA - costB;
  if (preferHigherProtein && a.proteinPerServingG !== b.proteinPerServingG) {
    return b.proteinPerServingG - a.proteinPerServingG;
  }
  return a.referencePrice - b.referencePrice || a.name.localeCompare(b.name);
}

export function productsByValue(): Product[] {
  return [...products].sort(compareByValue);
}

export function productsForBudget(tier: BudgetTier): Product[] {
  return products.filter((product) => inBudget(product.budgetTier, tier)).sort(compareByValue);
}

export function productsForRecipient(recipient: Recipient): Product[] {
  return products.filter((product) => product.recipients.includes(recipient)).sort(compareByValue);
}

export interface BundleMath {
  bundle: Bundle;
  items: Product[];
  price: number;
  protein: number;
  costPer100: number | null;
  allPricesChecked: boolean;
}

export function bundleMath(bundle: Bundle): BundleMath {
  const items = bundle.itemSlugs.map(getProduct);
  const price = items.reduce((sum, item) => sum + item.referencePrice, 0);
  const protein = items.reduce((sum, item) => sum + totalProteinG(item), 0);
  const costPer100 = protein > 0 ? (price / protein) * 100 : null;
  return {
    bundle,
    items,
    price,
    protein,
    costPer100,
    allPricesChecked: items.every((item) => item.priceChecked),
  };
}

export function bundlesForBudget(tier: BudgetTier): BundleMath[] {
  return bundles
    .map(bundleMath)
    .filter((math) => {
      if (tier === '100-plus') return math.price >= 100;
      if (tier === 'under-25') return math.price < 25;
      if (tier === 'under-50') return math.price < 50;
      return math.price < 100;
    });
}

function assertRelations(): void {
  for (const bundle of [heroBundle, ...bundles]) bundleMath(bundle);
  for (const guide of guides) {
    if (guide.faqs.length < 3) throw new Error(`faqs ${guide.slug}`);
    for (const slug of guide.productSlugs) getProduct(slug);
  }
}

assertRelations();
