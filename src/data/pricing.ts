export type PricingTierKey = 'hourly' | 'halfday' | 'fullday';

export interface PricingPlan {
  key: PricingTierKey;
  price: string;
  highlight: boolean;
}

export const PRICING_PLANS: PricingPlan[] = [
  { key: 'hourly', price: '450,000', highlight: false },
  { key: 'halfday', price: '2,200,000', highlight: true },
  { key: 'fullday', price: '3,800,000', highlight: false },
];
