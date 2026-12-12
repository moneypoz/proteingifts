export interface Bundle {
  slug: string;
  name: string;
  eyebrow: string;
  dek: string;
  itemSlugs: string[];
  footnote: string;
}

export const heroBundle: Bundle = {
  slug: 'unwrap',
  name: 'The unwrap',
  eyebrow: 'On the table',
  dek: 'A tub they recognize, a stainless shaker, and a candy-bar box. Click a piece.',
  itemSlugs: ['on-gold-standard-5lb', 'strada-insulated', 'barebells-variety'],
  footnote: 'The shaker is a planning price. The tub and the bar box were priced from public pages.',
};

export const bundles: Bundle[] = [
  {
    slug: 'stocking-stuffer',
    name: 'Stocking Stuffer Snack Pack Under $25',
    eyebrow: 'Under $25',
    dek: 'One box that fits the sock, and a shaker you tie to the ribbon. A second snack that stayed under $25 was not on this desk.',
    itemSlugs: ['poptarts-protein', 'helimix-vortex'],
    footnote: 'Protein grams are the Pop-Tarts only. The Helimix is there so the sock is not a gag by itself.',
  },
  {
    slug: 'gym-starter',
    name: 'The Classic Gym Starter Under $65',
    eyebrow: 'Under $65',
    dek: 'A 5 lb Gold Standard does not fit this budget anymore. This is for someone who will not scoop powder on day one.',
    itemSlugs: ['premier-protein-12', 'quest-bars-variety', 'poptarts-protein'],
    footnote: 'The pastry box is what keeps the kit under $65. A shaker on top would break it.',
  },
  {
    slug: 'performance-splurge',
    name: 'The Performance Splurge Under $120',
    eyebrow: 'Under $120',
    dek: 'A zero-carb isolate tub and a six-bar sampler. There is not enough left for the insulated shaker.',
    itemSlugs: ['isopure-zero-carb', 'david-protein-bars'],
    footnote: 'Both of these listings were price-checked. Adding the Strada pushes the kit over $120.',
  },
];
