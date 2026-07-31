export interface OfferItem {
  title: string;
  description: string;
  highlight?: boolean;
}

export const OFFERS_LIST: OfferItem[] = [
  {
    title: 'Extra 5% Off',
    description: 'Automatic 5% Off on all Prepaid orders',
    highlight: true,
  },
  {
    title: 'FREE SHIPPING',
    description: 'ON PREPAID ORDERS',
    highlight: true,
  },
  {
    title: 'Combo Packs',
    description: 'Pre-curated bundles at discounted prices + Free Surprise Stickers. Just add to cart.',
  },
  {
    title: 'Buy 6 Get 20% Off',
    description: 'Add 6 or more posters to your cart and unlock 20% discount automatically.',
  },
  {
    title: 'Buy 10 Get 30% Off',
    description: 'Add 10 or more posters to your cart and unlock 30% discount automatically.',
  },
  {
    title: 'Buy 14 Get 40% Off',
    description: 'Add 14 or more posters to your cart and unlock 40% discount automatically.',
  },
  {
    title: 'Buy 20 Get 50% Off',
    description: 'Add 20 or more posters to your cart and unlock 50% discount automatically.',
  },
];
