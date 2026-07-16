export type PricingItemKey = 'studioUse' | 'reels' | 'podcastNoEdit' | 'podcastTwo' | 'podcastThree';

export interface PricingItem {
  key: PricingItemKey;
  price: string;
}

export const PRICING_ITEMS: PricingItem[] = [
  { key: 'studioUse', price: '300.000' },
  { key: 'reels', price: '600.000' },
  { key: 'podcastNoEdit', price: '2.400.000' },
  { key: 'podcastTwo', price: '3.000.000' },
  { key: 'podcastThree', price: '3.600.000' },
];
