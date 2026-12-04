import type { ItemTier, MarketplaceItem } from '../../types/game';
import { CARS_ITEMS } from './cars';
import { REAL_ESTATE_ITEMS } from './realEstate';
import { ELECTRONICS_ITEMS } from './electronics';
import { ELECTRONICS_EXTRA_ITEMS } from './electronicsExtra';
import { HOME_ITEMS } from './home';
import { FASHION_ITEMS } from './fashion';
import { HOBBY_ITEMS } from './hobby';
import { VINTAGE_ITEMS } from './vintage';
import { EVERYDAY_EXTRA_ITEMS } from './everydayExtra';
import { GENUINE_EXTRA_ITEMS } from './genuineExtra';
import { SCAMMERS_EXTRA_ITEMS } from './scammersExtra';

function inferTier(item: MarketplaceItem): ItemTier {
  if (item.tier) return item.tier;
  if (item.category === 'real_estate') {
    return item.itemClass === 'luxury' ? 4 : 3;
  }
  if (item.category === 'cars') {
    if (item.itemClass === 'luxury') return 4;
    if (item.itemClass === 'mid') return 3;
    return 2;
  }
  if (item.priceUah >= 15000) return 2;
  return 1;
}

function interleave(...groups: MarketplaceItem[][]): MarketplaceItem[] {
  const result: MarketplaceItem[] = [];
  const maxLen = Math.max(...groups.map((g) => g.length));
  for (let i = 0; i < maxLen; i++) {
    for (const g of groups) {
      if (g[i]) result.push(g[i]);
    }
  }
  return result;
}

const RAW_ITEMS = interleave(
  [...CARS_ITEMS, ...GENUINE_EXTRA_ITEMS.filter((i) => i.category === 'cars'), ...SCAMMERS_EXTRA_ITEMS.filter((i) => i.category === 'cars')],
  [...REAL_ESTATE_ITEMS, ...GENUINE_EXTRA_ITEMS.filter((i) => i.category === 'real_estate'), ...SCAMMERS_EXTRA_ITEMS.filter((i) => i.category === 'real_estate')],
  [...ELECTRONICS_ITEMS, ...ELECTRONICS_EXTRA_ITEMS, ...GENUINE_EXTRA_ITEMS.filter((i) => i.category === 'electronics'), ...SCAMMERS_EXTRA_ITEMS.filter((i) => i.category === 'electronics')],
  [...HOME_ITEMS, ...EVERYDAY_EXTRA_ITEMS.filter((i) => i.category === 'home'), ...GENUINE_EXTRA_ITEMS.filter((i) => i.category === 'home'), ...SCAMMERS_EXTRA_ITEMS.filter((i) => i.category === 'home')],
  [...FASHION_ITEMS, ...EVERYDAY_EXTRA_ITEMS.filter((i) => i.category === 'fashion'), ...SCAMMERS_EXTRA_ITEMS.filter((i) => i.category === 'fashion')],
  [...HOBBY_ITEMS, ...EVERYDAY_EXTRA_ITEMS.filter((i) => i.category === 'hobby'), ...GENUINE_EXTRA_ITEMS.filter((i) => i.category === 'hobby')],
  VINTAGE_ITEMS
);

export const ALL_ITEMS: MarketplaceItem[] = RAW_ITEMS.map((item) => ({
  ...item,
  tier: inferTier(item),
}));

export const ITEMS_BY_ID: Record<string, MarketplaceItem> = Object.fromEntries(
  ALL_ITEMS.map((item) => [item.id, item])
);
