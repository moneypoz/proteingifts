import type { BudgetTier } from '../lib/pricing';

export interface BudgetPage {
  slug: BudgetTier;
  path: string;
  metaTitle: string;
  description: string;
  kicker: string;
  title: string;
  deck: string;
  paragraphs: string[];
}

export const budgetPages: BudgetPage[] = [
  {
    slug: 'under-25',
    path: '/under-25',
    metaTitle: 'Protein Gifts Under $25',
    description:
      'Protein gifts under $25: Pop-Tarts Protein, a Helimix shaker, and an insulated Strada. Dated reference prices and cost per 100 grams of protein.',
    kicker: 'Budget',
    title: 'Under $25',
    deck: 'Three things clear this line. One of them is not food. The famous tub does not.',
    paragraphs: [
      'A stocking budget and a protein budget stopped being the same number. The picks that still qualify are small on purpose: a pastry box, a finned shaker, and a stainless bottle sitting just under the cut. David’s six-bar sampler and Premier’s 12-pack are the near misses on the next page.',
      'Cost per 100 grams will look ugly on a $7 box with 10 grams a pastry, and it will be blank on the shakers. That is the point of showing the math. If you want protein per dollar, leave this page.',
    ],
  },
  {
    slug: 'under-50',
    path: '/under-50',
    metaTitle: 'Protein Gifts Under $50',
    description:
      'Protein gifts under $50, including everything under $25. Premier Protein, Orgain, Quest and David bars, and collagen — with dated prices and cost per 100g.',
    kicker: 'Budget',
    title: 'Under $50',
    deck: 'Ready-to-drink cases, bar boxes, a plant bag, and collagen. Still no Gold Standard.',
    paragraphs: [
      'This page includes the under-$25 gifts and the next shelf: Premier’s chocolate 12-pack, Orgain’s organic vanilla, Quest and David and Built, both collagens, and the snack boxes that missed a stocking. It is the practical gift range for someone you like and do not need to impress with a tub.',
      'Collagen rows count collagen grams. They will look efficient next to a candy-style bar and they will not do a whey tub’s job. The label on the row says so.',
    ],
  },
  {
    slug: 'under-100',
    path: '/under-100',
    metaTitle: 'Protein Gifts Under $100',
    description:
      'Protein gifts under $100: Isopure Zero Carb, Transparent Labs, Barebells, Quest chips, and a Ninja Blast. The 5 lb Gold Standard no longer fits.',
    kicker: 'Budget',
    title: 'Under $100',
    deck: 'The last page where a whey tub still fits — and it is not the famous one.',
    paragraphs: [
      'Isopure’s unflavored zero-carb tub is the whey that still lands here. Transparent Labs is the short-label planning price. Barebells, the Quest chip club pack, and the Ninja Blast are the gifts that feel expensive without crossing three figures. Gold Standard’s 5 lb tub moved to the next page.',
      'Everything under $50 is included, because a budget ceiling is a ceiling. Use the cost column if you are choosing between a month of Isopure and a case of shakes.',
    ],
  },
  {
    slug: '100-plus',
    path: '/100-plus',
    metaTitle: 'Protein Gifts $100 and Up',
    description:
      'Protein gifts over $100: Gold Standard 5 lb and 10 lb, plus Dymatize ISO100. December 2026 reference prices and the cost of 100 grams of protein.',
    kicker: 'Budget',
    title: '$100 and up',
    deck: 'Three tubs. The best protein-per-dollar on the site is the hardest one to wrap.',
    paragraphs: [
      'This is the serious-gift page: Gold Standard in 5 lb and 10 lb, and Dymatize ISO100. The 10 lb tub wins the cost-per-100g column and loses on storage and on whether Amazon is even offering it. ISO100 is the isolate you buy because they asked, not because the math told you to.',
      'The editor’s pick is the 5 lb chocolate tub. It is not the cheapest protein in the catalog. It is the one a recipient can identify before they read the card. The performance bundle under $120 lives with the assembled gifts, not as a single SKU.',
    ],
  },
];

export function getBudgetPage(slug: string): BudgetPage | undefined {
  return budgetPages.find((page) => page.slug === slug);
}
