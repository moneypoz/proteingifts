import { budgetTierFor, type BudgetTier } from '../lib/pricing';

export type Category = 'whey' | 'plant' | 'rtd' | 'bars' | 'snacks' | 'collagen' | 'accessories';
export type Recipient = 'lifter' | 'her' | 'stocking' | 'vegan' | 'beginner';
export type Pack = 'tub' | 'carton' | 'bottle' | 'shaker' | 'blender';

export interface Product {
  slug: string;
  name: string;
  brand: string;
  mark: string;
  asin: string;
  verifiedAsin: boolean;
  category: Category;
  pack: Pack;
  budgetTier: BudgetTier;
  recipients: Recipient[];
  proteinPerServingG: number;
  servings: number;
  referencePrice: number;
  priceAsOf: string;
  /** True when the dollar amount was seen on a public listing or tracker. */
  priceChecked: boolean;
  priceNote?: string;
  certifications: string[];
  pros: string[];
  cons: string[];
  bestFor: string;
  editorialNote: string;
  directBrandUrl?: string;
  imageUrl?: string;
}

export const products: Product[] = [
  {
    slug: 'on-gold-standard-5lb',
    name: 'Gold Standard 100% Whey, Double Rich Chocolate, 5 lb',
    brand: 'Optimum Nutrition',
    mark: 'ON',
    asin: 'B000QSNYGI',
    verifiedAsin: true,
    category: 'whey',
    pack: 'tub',
    budgetTier: '100-plus',
    recipients: ['lifter', 'her', 'beginner'],
    proteinPerServingG: 24,
    servings: 74,
    referencePrice: 105.99,
    priceAsOf: '2026-12-10',
    priceChecked: true,
    priceNote: 'Public price tracker. This is the familiar 5 lb tub, and it is no longer an under-$60 gift.',
    certifications: [],
    pros: [
      '24g from the whey blend people already know how to mix',
      '74 servings, so the tub outlasts a month of curiosity',
      'Double Rich Chocolate is made without sucralose',
    ],
    cons: [
      'A $100-plus gift in December 2026, not a casual add-on',
      'Foams and clumps if the bottle is warm or the liquid is short',
    ],
    bestFor: 'The person who wants the tub they will recognize in a photo',
    editorialNote:
      'Double Rich Chocolate still drinks like chocolate milk you mixed on purpose. Use cold water or milk, about eight to ten ounces, and a short shake. The brand says the formula is banned-substance tested. That is not NSF Certified for Sport, so we do not print that badge.',
    directBrandUrl: 'https://www.optimumnutrition.com/',
  },
  {
    slug: 'on-gold-standard-10lb',
    name: 'Gold Standard 100% Whey, Double Rich Chocolate, 10 lb',
    brand: 'Optimum Nutrition',
    mark: 'ON',
    asin: 'B000GIQT2O',
    verifiedAsin: true,
    category: 'whey',
    pack: 'tub',
    budgetTier: '100-plus',
    recipients: ['lifter'],
    proteinPerServingG: 24,
    servings: 149,
    referencePrice: 189.99,
    priceAsOf: '2026-12-08',
    priceChecked: true,
    priceNote:
      'Tracker price for ASIN B000GIQT2O. The same page has also shown no featured offer, so treat availability as part of the gift.',
    certifications: [],
    pros: [
      'The best cost per 100g of protein among the tubs we priced',
      '149 servings of the same 24g chocolate shake as the 5 lb',
      'One less reorder for someone who already lives on this flavor',
    ],
    cons: [
      'A huge pouch to wrap, store, and actually finish',
      'Listings at this size go in and out of a real Amazon offer',
    ],
    bestFor: 'A lifter with shelf space who will still be on chocolate in March',
    editorialNote:
      'Same shake as the 5 lb, worse as a surprise if they rent a small kitchen. The math is the reason to buy it: more protein per dollar than the 5 lb, if the offer is actually in stock when you check out.',
    directBrandUrl: 'https://www.optimumnutrition.com/',
  },
  {
    slug: 'dymatize-iso100',
    name: 'ISO100 Hydrolyzed Whey Isolate, Gourmet Chocolate, 5 lb',
    brand: 'Dymatize',
    mark: 'ISO',
    asin: 'B002N6F2UW',
    verifiedAsin: true,
    category: 'whey',
    pack: 'tub',
    budgetTier: '100-plus',
    recipients: ['lifter'],
    proteinPerServingG: 25,
    servings: 71,
    referencePrice: 168.99,
    priceAsOf: '2026-12-11',
    priceChecked: true,
    priceNote:
      'Listing title still says 76 servings. The spec table we checked, and the tracker, say 71. We score 71.',
    certifications: [],
    pros: [
      '25g hydrolyzed isolate that drinks thinner than a concentrate blend',
      'Less film left in the cup',
      'Gourmet Chocolate is cocoa-forward if they are bored of milkshake whey',
    ],
    cons: [
      'You pay isolate money and get fewer servings than the title implies',
      'Sucralose is on the label, and some people taste it immediately',
    ],
    bestFor: 'Someone who already owns Gold Standard and wants a leaner tub',
    editorialNote:
      'This is the isolate gift, not the value gift. It mixes thin, tastes like cocoa more than a diner milkshake, and the serving-count mismatch on the listing is worth knowing before you trust the “76 servings” line in the title.',
    directBrandUrl: 'https://www.dymatize.com/',
  },
  {
    slug: 'isopure-zero-carb',
    name: 'Zero Carb Whey Isolate, Unflavored, 2.55 lb',
    brand: 'Isopure',
    mark: 'IP',
    asin: 'B002TG3QPO',
    verifiedAsin: true,
    category: 'whey',
    pack: 'tub',
    budgetTier: 'under-100',
    recipients: ['lifter'],
    proteinPerServingG: 25,
    servings: 47,
    referencePrice: 88.23,
    priceAsOf: '2026-12-11',
    priceChecked: true,
    priceNote: 'Unflavored 2.55 lb. Creamy vanilla in the large tub is a different, much more expensive listing.',
    certifications: [],
    pros: [
      '25g isolate and 0g carbs on the unflavored label',
      'Mixes thin and almost clear',
      'The whey tub that still fits under $100 on this desk',
    ],
    cons: [
      'Unflavored tastes like almost nothing, which is a hard surprise',
      '47 servings is a smaller stash than a 5 lb Gold Standard',
    ],
    bestFor: 'A lifter who counts carbs and will not be offended by a plain shake',
    editorialNote:
      'Unflavored is the honest zero-carb tub. It tastes like almost nothing, which is the point and the risk. Do not buy it for someone who wants dessert. The vanilla giant size is a different product and was priced like a $100-plus gift when we looked.',
  },
  {
    slug: 'transparent-labs-whey',
    name: '100% Grass-Fed Whey, 30 servings',
    brand: 'Transparent Labs',
    mark: 'TL',
    asin: '',
    verifiedAsin: false,
    category: 'whey',
    pack: 'tub',
    budgetTier: 'under-100',
    recipients: ['lifter'],
    proteinPerServingG: 28,
    servings: 30,
    referencePrice: 59.99,
    priceAsOf: '2026-12-12',
    priceChecked: false,
    priceNote: 'Direct-brand planning price for a 30-serving tub at 28g. Buy it from them, not a random marketplace seller.',
    certifications: [],
    pros: [
      '28g and a short label for people who read ingredients',
      'The brand’s pitch is published tests, and the direct site is the checkout',
      'Thirty servings is an easy month to explain on a gift note',
    ],
    cons: [
      'A one-month tub looks small next to a 5 lb gift',
      'The price on this row is a planning figure',
    ],
    bestFor: 'Someone who cares what else is in the tub besides protein',
    editorialNote:
      'Say “one month” on the card so the tub does not look stingy next to Gold Standard. We did not lock an Amazon ASIN. The button under the brand name is the maker’s site; the Amazon button is a search.',
    directBrandUrl: 'https://www.transparentlabs.com/',
  },
  {
    slug: 'orgain-organic-plant',
    name: 'Organic Plant Protein, Vanilla Bean, 2.03 lb',
    brand: 'Orgain',
    mark: 'OG',
    asin: 'B00J074W7Q',
    verifiedAsin: true,
    category: 'plant',
    pack: 'tub',
    budgetTier: 'under-50',
    recipients: ['vegan', 'her', 'beginner'],
    proteinPerServingG: 21,
    servings: 20,
    referencePrice: 31.98,
    priceAsOf: '2026-12-10',
    priceChecked: true,
    priceNote: 'The priced listing is vanilla bean, 21g, 20 servings. Chocolate is a different ASIN.',
    certifications: ['USDA Organic'],
    pros: [
      'USDA Organic plant blend that does not taste like straight pea',
      'Vanilla bean is a safer guess than a chocolate they might hate',
      'Easy to find the week of the party',
    ],
    cons: [
      'Thicker than whey, and the 2.03 lb bag is only 20 servings',
      'Organic is the claim. It is not a sport certification',
    ],
    bestFor: 'A first plant protein, or anyone who asked for organic',
    editorialNote:
      'Vanilla bean is the tub we priced, not chocolate. It is thicker than whey; they will want more water than the scoop line suggests. Buy this when the brief is “vegan and not sad,” not when they need NSF Certified for Sport.',
    directBrandUrl: 'https://orgain.com/',
  },
  {
    slug: 'momentous-plant',
    name: 'Plant Protein',
    brand: 'Momentous',
    mark: 'MO',
    asin: '',
    verifiedAsin: false,
    category: 'plant',
    pack: 'tub',
    budgetTier: 'under-100',
    recipients: ['vegan', 'lifter', 'her'],
    proteinPerServingG: 20,
    servings: 15,
    referencePrice: 54,
    priceAsOf: '2026-12-12',
    priceChecked: false,
    priceNote: 'Planning price and a 15-serving, 20g assumption. Momentous changes bag sizes. Re-check the label.',
    certifications: ['NSF Certified for Sport'],
    pros: [
      'NSF Certified for Sport, the certification we will actually print',
      'Plant protein for a tested athlete who will not use whey',
      'Bought from the brand, which is where this product actually lives',
    ],
    cons: [
      'Among the powders here, this is the expensive one per 100 grams',
      'Serving count and price are planning figures',
    ],
    bestFor: 'A tested athlete who already knows the logo',
    editorialNote:
      'This is not a first tub. The bag is small, the certification is the reason to spend the money, and a casual gym gift is better as Orgain. We did not lock an Amazon ASIN because the real checkout is the brand.',
    directBrandUrl: 'https://www.livemomentous.com/',
  },
  {
    slug: 'premier-protein-12',
    name: '30g Protein Shake, Chocolate, 12-pack',
    brand: 'Premier Protein',
    mark: 'PP',
    asin: 'B008JGIZGS',
    verifiedAsin: true,
    category: 'rtd',
    pack: 'bottle',
    budgetTier: 'under-50',
    recipients: ['beginner', 'lifter', 'her'],
    proteinPerServingG: 30,
    servings: 12,
    referencePrice: 26.74,
    priceAsOf: '2026-12-10',
    priceChecked: true,
    priceNote: 'Chocolate 12-pack, 11 fl oz bottles, ASIN B008JGIZGS. Tracker price.',
    certifications: [],
    pros: [
      '30g and no scoop, which is the whole beginner gift',
      'Shelf-stable chocolate, so you are not buying ice packs',
      'One of the better costs per 100g in the fridge aisle',
    ],
    cons: [
      'Twelve 11 fl oz bottles is a heavy doorstep, not a stocking',
      'Sweet in the way ready-to-drink shakes are sweet',
    ],
    bestFor: 'Someone who will drink a shake and will not wash a shaker',
    editorialNote:
      'Chocolate is the flavor to gift. The case is the catch: it is a real box, and it should show up at the door, not inside a sock. Thirty grams a bottle is why it belongs in a starter kit.',
    directBrandUrl: 'https://www.premierprotein.com/',
  },
  {
    slug: 'fairlife-core-power',
    name: 'Core Power 26g, Chocolate, 14 fl oz, 12-pack',
    brand: 'fairlife',
    mark: 'FL',
    asin: 'B098MYSF3L',
    verifiedAsin: true,
    category: 'rtd',
    pack: 'bottle',
    budgetTier: 'under-50',
    recipients: ['her', 'beginner', 'lifter'],
    proteinPerServingG: 26,
    servings: 12,
    referencePrice: 32.99,
    priceAsOf: '2026-12-12',
    priceChecked: false,
    priceNote: 'ASIN B098MYSF3L is the 26g chocolate 12-pack. $32.99 is a planning price. Elite 42g is a different listing.',
    certifications: [],
    pros: [
      'Tastes like chocolate milk because it is ultra-filtered milk',
      '26g, with the calcium and electrolyte story on the label',
      'A known brand for someone who will not drink a “shake”',
    ],
    cons: [
      'This row is the 26g bottle, not Elite’s 42g',
      'Planning price, and a 12-pack is still a doorstep',
    ],
    bestFor: 'Someone who wants chocolate milk that happens to carry protein',
    editorialNote:
      'Core Power tastes closer to the dairy aisle than Premier does. That is the gift. Do not confuse it with Elite: the 42g bottle is a different ASIN, and we did not price it. We also do not claim this 26g carton is lactose-free; Elite’s listing is the one that says that.',
    directBrandUrl: 'https://www.fairlife.com/',
  },
  {
    slug: 'barebells-variety',
    name: 'Protein Bar Variety, Caramel Cashew & Cookies & Cream, 24 bars',
    brand: 'Barebells',
    mark: 'BB',
    asin: '',
    verifiedAsin: false,
    category: 'bars',
    pack: 'carton',
    budgetTier: 'under-100',
    recipients: ['her', 'lifter'],
    proteinPerServingG: 20,
    servings: 24,
    referencePrice: 67.5,
    priceAsOf: '2026-12-12',
    priceChecked: true,
    priceNote: 'Seen on an Amazon campaign page for a 24-bar caramel and cookies pack. We do not have a clean ASIN, so the button is a search.',
    certifications: [],
    pros: [
      '20g in a bar that eats like a candy bar',
      'Caramel cashew and cookies and cream are the flavors people steal',
      'The wrapper looks finished without wrapping paper',
    ],
    cons: [
      'A 24-bar box is a lot of money for 20g snacks',
      'No verified ASIN on this row',
    ],
    bestFor: 'The sweet tooth who thinks they hate protein bars',
    editorialNote:
      'The texture is closer to a candy bar than a Quest bar, which is why a variety box disappears. Twenty grams is a snack, not dinner. Search the 24-count caramel and cookies pack and confirm the count in the cart before you trust our line.',
    directBrandUrl: 'https://www.barebells.com/',
  },
  {
    slug: 'quest-bars-variety',
    name: 'Protein Bar Ultimate Variety Pack, 12 count',
    brand: 'Quest',
    mark: 'QB',
    asin: 'B01BKG830Q',
    verifiedAsin: true,
    category: 'bars',
    pack: 'carton',
    budgetTier: 'under-50',
    recipients: ['lifter', 'beginner', 'stocking'],
    proteinPerServingG: 20,
    servings: 12,
    referencePrice: 26.49,
    priceAsOf: '2026-12-12',
    priceChecked: false,
    priceNote: 'ASIN B01BKG830Q is a 12-bar variety. $26.49 is a planning price. Bars on the box run 20–21g; we score 20g.',
    certifications: [],
    pros: [
      'Holds up in a gym bag and a hot car',
      'A variety box avoids the one-flavor mistake',
      'The listing says gluten-free',
    ],
    cons: [
      'Dense and chewy, and some people never get past that',
      'Planning price, and we score the low end of the protein range',
    ],
    bestFor: 'A gym bag, or a large stocking if you accept a chewy bar',
    editorialNote:
      'Guessing a single Quest flavor is how someone ends up with twelve cinnamon rolls. Buy the variety. The texture is the complaint and the feature: it survives a console in July. We score 20 grams so a 21 gram cookie-dough bar does not flatter the math.',
    directBrandUrl: 'https://www.questnutrition.com/',
  },
  {
    slug: 'david-protein-bars',
    name: 'Protein Bar Variety Sampler, 6 count',
    brand: 'David',
    mark: 'DV',
    asin: 'B0FPDLYS5Z',
    verifiedAsin: true,
    category: 'bars',
    pack: 'carton',
    budgetTier: 'under-50',
    recipients: ['lifter', 'stocking', 'beginner'],
    proteinPerServingG: 28,
    servings: 6,
    referencePrice: 26.99,
    priceAsOf: '2026-12-12',
    priceChecked: true,
    priceNote:
      'Six-bar sampler at $26.99. Amazon has filed this ASIN under a generic brand. Confirm the wrapper says David.',
    certifications: [],
    pros: [
      '28g protein at about 150 calories, which is the reason to buy it',
      'Six bars is enough to find a flavor before a case',
      'A large stocking can actually hold it',
    ],
    cons: [
      'Drier bite than a candy-style bar',
      'Confirm the seller is shipping David wrappers',
    ],
    bestFor: 'Someone who already tracks and wants the density, not the candy',
    editorialNote:
      'The wrapper does the explaining: 28 grams, about 150 calories. It is drier than Barebells. This 6-pack misses a strict under-$25 stocking by a dollar and change, and the generic brand name on the ASIN is a real checkout risk.',
    directBrandUrl: 'https://davidprotein.com/',
  },
  {
    slug: 'built-puff-bars',
    name: 'Puff Protein Bars, Variety, 12 count',
    brand: 'Built',
    mark: 'BP',
    asin: '',
    verifiedAsin: false,
    category: 'bars',
    pack: 'carton',
    budgetTier: 'under-50',
    recipients: ['her', 'stocking', 'beginner'],
    proteinPerServingG: 15,
    servings: 12,
    referencePrice: 29.99,
    priceAsOf: '2026-12-12',
    priceChecked: true,
    priceNote: '12-count variety seen at $29.99 on an Amazon placement. No ASIN locked. We score 15g, the floor of the stated 15–17g range.',
    certifications: [],
    pros: [
      'Marshmallow-puff texture, which is not a chalky bar',
      'Twelve bars is a normal gift, not a club pack',
      'The listing says some flavors are gluten-free — check the wrapper',
    ],
    cons: [
      '15g loses to Quest and David on protein',
      'Collagen in the formula makes this a no for vegans',
    ],
    bestFor: 'The person who says they hate protein bars',
    editorialNote:
      'Built’s puff eats like a cereal marshmallow. That is the whole assignment. Protein is the compromise, so we score the bottom of the range instead of the 17 gram flavor. Do not put it in a vegan guide.',
    directBrandUrl: 'https://builtbar.com/',
  },
  {
    slug: 'quest-protein-chips',
    name: 'Protein Chips Variety, BBQ, Cheddar, Sour Cream & Onion, 24 bags',
    brand: 'Quest',
    mark: 'QC',
    asin: 'B0GHCRDT29',
    verifiedAsin: true,
    category: 'snacks',
    pack: 'carton',
    budgetTier: 'under-100',
    recipients: ['lifter'],
    proteinPerServingG: 19,
    servings: 24,
    referencePrice: 59.96,
    priceAsOf: '2026-12-12',
    priceChecked: true,
    priceNote: '24-bag variety, 19g per bag, listed at $59.96. This is a club pack.',
    certifications: [],
    pros: [
      '19g in a salty bag, which is a different gift than another sweet bar',
      'BBQ, cheddar, and sour cream and onion cover the savory craving',
      'A real pantry restock if you are not trying to stuff a stocking',
    ],
    cons: [
      'Club-pack size, and a middling cost per 100g',
      'Air-filled bags crush if a tub rides on top of them',
    ],
    bestFor: 'A pantry, not a stocking',
    editorialNote:
      'They crunch, they are salty, and they are not potato chips. Ranch-style and cheddar get finished; the variety pack is how they find that out. Twenty-four bags will not fit in a sock. Ship them in their own box.',
    directBrandUrl: 'https://www.questnutrition.com/',
  },
  {
    slug: 'legendary-pastry',
    name: 'Tasty Pastry, 20g protein',
    brand: 'Legendary Foods',
    mark: 'LF',
    asin: 'B08KHW1J4K',
    verifiedAsin: true,
    category: 'snacks',
    pack: 'carton',
    budgetTier: 'under-50',
    recipients: ['stocking', 'her', 'beginner'],
    proteinPerServingG: 20,
    servings: 10,
    referencePrice: 28,
    priceAsOf: '2026-12-12',
    priceChecked: false,
    priceNote: 'ASIN B08KHW1J4K. $28 is a planning price. An older buyer photo of this ASIN showed 10 pastries; confirm the count.',
    certifications: [],
    pros: [
      '20g in a toaster-pastry shape people understand immediately',
      'The listing says gluten-free',
      'Novel enough to feel like a find',
    ],
    cons: [
      'Very sweet, and the filling is thinner than a Pop-Tart',
      'Confirm the pastry count in the cart',
    ],
    bestFor: 'A stocking when you want twenty grams and a wink',
    editorialNote:
      'The icing is the gift. It is sweeter than a bar and more novel than a tub, and it is not a breakfast you should oversell. We locked the ASIN and not the live price, and the count on the box has not been stable across buyer photos.',
    directBrandUrl: 'https://www.legendaryfoods.com/',
  },
  {
    slug: 'poptarts-protein',
    name: 'Pop-Tarts Protein',
    brand: 'Pop-Tarts',
    mark: 'PT',
    asin: '',
    verifiedAsin: false,
    category: 'snacks',
    pack: 'carton',
    budgetTier: 'under-25',
    recipients: ['stocking', 'her', 'beginner'],
    proteinPerServingG: 10,
    servings: 12,
    referencePrice: 7.49,
    priceAsOf: '2026-12-12',
    priceChecked: false,
    priceNote: 'Planning price. Assumption: 10g per pastry and 12 pastries in the box. No ASIN locked, so the button is a search.',
    certifications: [],
    pros: [
      'Tastes familiar, so the box gets eaten',
      'Physically a stocking gift',
      'Ten grams is honest if you do not pretend it replaces a shake',
    ],
    cons: [
      'Ten grams is half of a serious bar',
      'A box alone reads as a joke',
    ],
    bestFor: 'The small thing in the sock, next to something else',
    editorialNote:
      'They taste like the cereal aisle, which is why they disappear on December 26 and why a box alone feels like a gag. Pair it. We did not lock an ASIN, and the 10 gram, 12 pastry assumption is labeled as a planning figure for a reason.',
  },
  {
    slug: 'legendary-chips',
    name: 'Protein Chips',
    brand: 'Legendary Foods',
    mark: 'LC',
    asin: '',
    verifiedAsin: false,
    category: 'snacks',
    pack: 'carton',
    budgetTier: 'under-50',
    recipients: ['stocking', 'lifter'],
    proteinPerServingG: 20,
    servings: 7,
    referencePrice: 33.99,
    priceAsOf: '2026-12-12',
    priceChecked: false,
    priceNote: 'Planning price for a 7-bag pack at 20g. No ASIN locked.',
    certifications: [],
    pros: [
      'Popped texture, closer to a crisp than a fried chip',
      'The protein number on the bag is why they got passed around',
      'An add-on next to a tub, not the whole gift',
    ],
    cons: [
      'Planning price and no locked ASIN',
      'Easy to overpay per 100 grams versus any tub on this desk',
    ],
    bestFor: 'A “you have to try this” extra, not the only present',
    editorialNote:
      'Popped, not fried, so the bite is lighter than Quest’s tortilla chip. The brand’s protein claim is the virality. Until we lock a listing, treat the price and the 7-bag count as a plan and read the bag in the cart.',
    directBrandUrl: 'https://www.legendaryfoods.com/',
  },
  {
    slug: 'vital-proteins-collagen',
    name: 'Collagen Peptides, Unflavored, 20 oz',
    brand: 'Vital Proteins',
    mark: 'VP',
    asin: 'B00K6JUG4K',
    verifiedAsin: true,
    category: 'collagen',
    pack: 'tub',
    budgetTier: 'under-50',
    recipients: ['her'],
    proteinPerServingG: 20,
    servings: 28,
    referencePrice: 38.99,
    priceAsOf: '2026-12-06',
    priceChecked: true,
    priceNote:
      'Tracker price for the 20 oz canister. The measurements table listed 28 servings; the title has also said 27. We score 20g collagen and 28 servings.',
    certifications: [],
    pros: [
      'Dissolves in hot coffee, which is the actual use',
      'The canister looks like a kitchen object',
      '20g collagen peptides on the classic scoop',
    ],
    cons: [
      'Not a complete protein for building muscle',
      'Serving count on the live title moves between 27 and 28',
    ],
    bestFor: 'A coffee drinker, not a bulk',
    editorialNote:
      'Stir it into hot coffee. That is the gift. It is collagen, not a whey replacement, and buying it for someone who asked for “protein for the gym” is how this present misses. The canister still looks like something you meant to give.',
    directBrandUrl: 'https://www.vitalproteins.com/',
  },
  {
    slug: 'sports-research-collagen',
    name: 'Collagen Peptides, Dark Chocolate, 1.41 lb',
    brand: 'Sports Research',
    mark: 'SR',
    asin: 'B07DX9Z25Q',
    verifiedAsin: true,
    category: 'collagen',
    pack: 'tub',
    budgetTier: 'under-50',
    recipients: ['her'],
    proteinPerServingG: 11,
    servings: 40,
    referencePrice: 34.95,
    priceAsOf: '2026-12-12',
    priceChecked: true,
    priceNote:
      'Dark chocolate, 40 servings on the size line, listed at $34.95. Listing copy alternates between 10g and 11g of protein. We score 11g collagen.',
    certifications: [],
    pros: [
      'Lower scoop price than the Vital canister',
      'Dark chocolate if they will not drink unflavored',
      'The brand says the powder is third-party tested',
    ],
    cons: [
      'Collagen, not whey, and the listing disagrees with itself on grams',
      'Looks more like a supplement jar than a gift',
    ],
    bestFor: 'The same coffee job as Vital, on a tighter budget',
    editorialNote:
      'Same stir-into-coffee use as Vital, usually less per scoop and less per dollar. This row is dark chocolate, not the plain pouch. We do not print a named sport certification. “Third-party tested” is the brand’s sentence, and the 10g versus 11g wobble is why the score uses 11g of collagen and says so.',
    directBrandUrl: 'https://www.sportsresearch.com/',
  },
  {
    slug: 'ninja-blast',
    name: 'Blast Portable Blender, 18 oz, Black Marble',
    brand: 'Ninja',
    mark: 'NB',
    asin: 'B0DKV8HLCP',
    verifiedAsin: true,
    category: 'accessories',
    pack: 'blender',
    budgetTier: 'under-100',
    recipients: ['lifter', 'her', 'beginner', 'vegan'],
    proteinPerServingG: 0,
    servings: 0,
    referencePrice: 59.99,
    priceAsOf: '2026-12-12',
    priceChecked: false,
    priceNote: 'ASIN B0DKV8HLCP. A price tracker showed it out of stock with no price. $59.99 is a planning figure.',
    certifications: [],
    pros: [
      'Blends one shake or a cup of frozen fruit without a countertop appliance',
      'The vessel is the jar',
      'Cordless, and sized for a desk or a bag',
    ],
    cons: [
      'Loud for its size',
      'Out of stock when we checked a tracker, so the price is a plan',
    ],
    bestFor: 'A counter gift for someone who already has powder',
    editorialNote:
      'USB-C, 18 ounces, and actually useful, which is more than most “gift gadgets.” It is not a stocking item. Zero grams of protein, on purpose. The Black Marble listing is the ASIN; confirm it is shipping before you wrap a picture of it.',
    directBrandUrl: 'https://www.ninjakitchen.com/',
  },
  {
    slug: 'strada-insulated',
    name: 'Strada Insulated Stainless Shaker',
    brand: 'BlenderBottle',
    mark: 'ST',
    asin: '',
    verifiedAsin: false,
    category: 'accessories',
    pack: 'shaker',
    budgetTier: 'under-25',
    recipients: ['lifter', 'her', 'beginner', 'stocking', 'vegan'],
    proteinPerServingG: 0,
    servings: 0,
    referencePrice: 24.99,
    priceAsOf: '2026-12-12',
    priceChecked: false,
    priceNote: 'Planning price for the insulated stainless Strada, not the cheaper Tritan Strada. No ASIN locked.',
    certifications: [],
    pros: [
      'Insulated stainless keeps a shake cold through a commute',
      'A carry loop and a lid that seals',
      'The right object if they already own powder',
    ],
    cons: [
      'No verified ASIN, and plastic Strada listings are easy to buy by mistake',
      'Not a protein gift by itself',
    ],
    bestFor: 'Next to a tub, or alone if they already have one',
    editorialNote:
      'This is the insulated stainless bottle. If the Amazon result is clear Tritan plastic, it is the wrong Strada. The gasket wants the top rack. At this planning price it scrapes under $25, which makes it the gear end of a stocking, not the snack.',
    directBrandUrl: 'https://www.blenderbottle.com/',
  },
  {
    slug: 'helimix-vortex',
    name: 'Helimix Vortex Shaker',
    brand: 'Helimix',
    mark: 'HX',
    asin: '',
    verifiedAsin: false,
    category: 'accessories',
    pack: 'shaker',
    budgetTier: 'under-25',
    recipients: ['lifter', 'beginner', 'stocking', 'vegan', 'her'],
    proteinPerServingG: 0,
    servings: 0,
    referencePrice: 16.95,
    priceAsOf: '2026-12-12',
    priceChecked: false,
    priceNote: 'Planning price. No ASIN locked. The point of the bottle is the internal fin, not a mixing ball.',
    certifications: [],
    pros: [
      'No wire ball to lose in the dishwasher',
      'Light enough to add to a tub without a second decision',
      'Fits a stocking',
    ],
    cons: [
      'Not insulated — ice dies',
      'The fins only work if they shake it like they mean it',
    ],
    bestFor: 'The add-on when the main gift is a tub',
    editorialNote:
      'The vortex fins replace the rattling ball. It works if they actually shake it, and it does not keep a shake cold past the walk to the car. That is fine. It is the inexpensive object that makes a tub feel like a kit.',
    directBrandUrl: 'https://www.helimix.com/',
  },
];

function assertCatalog(list: Product[]): void {
  if (list.length < 18 || list.length > 22) {
    throw new Error(`Expected 18–22 products, found ${list.length}`);
  }
  const slugs = new Set<string>();
  for (const product of list) {
    if (slugs.has(product.slug)) throw new Error(`Duplicate slug ${product.slug}`);
    slugs.add(product.slug);
    const tier = budgetTierFor(product.referencePrice);
    if (product.budgetTier !== tier) {
      throw new Error(`${product.slug} at ${product.referencePrice} should be ${tier}, not ${product.budgetTier}`);
    }
    if (product.pros.length < 2 || product.pros.length > 3) throw new Error(`pros length ${product.slug}`);
    if (product.cons.length < 1 || product.cons.length > 2) throw new Error(`cons length ${product.slug}`);
    if (product.recipients.length < 1) throw new Error(`recipients ${product.slug}`);
    if (product.editorialNote.length < 80) throw new Error(`thin note ${product.slug}`);
    if (product.verifiedAsin && !/^[A-Z0-9]{10}$/.test(product.asin)) {
      throw new Error(`verified ASIN missing on ${product.slug}`);
    }
    if (!product.verifiedAsin && product.asin !== '' && !/^[A-Z0-9]{10}$/.test(product.asin)) {
      throw new Error(`bad ASIN on ${product.slug}`);
    }
    if (product.category === 'accessories' && product.proteinPerServingG !== 0) {
      throw new Error(`accessory protein ${product.slug}`);
    }
    if (product.category !== 'accessories' && product.proteinPerServingG <= 0) {
      throw new Error(`missing protein ${product.slug}`);
    }
  }
}

assertCatalog(products);

// Every product ships with a real retail packshot in public/images/products/<slug>.webp.
for (const product of products) {
  product.imageUrl ??= `/images/products/${product.slug}.webp`;
}
