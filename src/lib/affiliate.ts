import type { Product } from '../data/products';

const FALLBACK_TAG = 'proteingifts-20';

function amazonTag(): string {
  const raw = import.meta.env.PUBLIC_AMAZON_TAG || FALLBACK_TAG;
  return /^[A-Za-z0-9_-]{2,40}$/.test(raw) ? raw : FALLBACK_TAG;
}

export function gaMeasurementId(): string | null {
  const id = import.meta.env.PUBLIC_GA4_ID;
  if (!id) return null;
  return /^G-[A-Z0-9]+$/.test(id) ? id : null;
}

export function amazonHref(product: Pick<Product, 'asin' | 'verifiedAsin' | 'brand' | 'name'>): string {
  const tag = encodeURIComponent(amazonTag());
  if (product.verifiedAsin && /^[A-Z0-9]{10}$/.test(product.asin)) {
    return `https://www.amazon.com/dp/${product.asin}?tag=${tag}&linkCode=ll1`;
  }
  const query = encodeURIComponent(`${product.brand} ${product.name}`);
  return `https://www.amazon.com/s?k=${query}&tag=${tag}`;
}

function brandEarnsCommission(url: string): boolean {
  return /[?&](tag|affid|affiliate|irclickid|ref)=/i.test(url);
}

export interface AffiliateAttrs {
  href: string;
  rel: string;
  target: '_blank';
  'data-affiliate-product': string;
  'data-affiliate-merchant': 'amazon' | 'brand';
}

export function amazonAttrs(product: Product): AffiliateAttrs {
  return {
    href: amazonHref(product),
    rel: 'nofollow sponsored noopener noreferrer',
    target: '_blank',
    'data-affiliate-product': product.slug,
    'data-affiliate-merchant': 'amazon',
  };
}

export function brandAttrs(product: Product): AffiliateAttrs | null {
  if (!product.directBrandUrl) return null;
  const earns = brandEarnsCommission(product.directBrandUrl);
  return {
    href: product.directBrandUrl,
    rel: earns ? 'nofollow sponsored noopener noreferrer' : 'noopener noreferrer',
    target: '_blank',
    'data-affiliate-product': product.slug,
    'data-affiliate-merchant': 'brand',
  };
}

export function amazonLabel(product: Product): string {
  return product.verifiedAsin ? 'View on Amazon' : 'Search on Amazon';
}
