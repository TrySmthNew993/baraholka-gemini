import type { MarketplaceItem, NegotiationSession, SellableItem } from '../types/game';

export const READY_TO_SELL_ITEMS: SellableItem[] = [
  // ===== LEGAL NEW =====
  {
    id: 'sell-new-airpods',
    title: {
      uk: 'AirPods Pro 2 (Нові запечатані, з розпродажу)',
      en: 'AirPods Pro 2 (Brand New Sealed, Clearance)',
    },
    legality: 'legal_new',
    costUah: 7200,
    marketValueUah: 9800,
    image: './images/items/airpods-pro.jpg',
  },
  {
    id: 'sell-new-pixel',
    title: {
      uk: 'Google Pixel 9 Pro (Новий, офіційний чек)',
      en: 'Google Pixel 9 Pro (Brand New, Store Receipt)',
    },
    legality: 'legal_new',
    costUah: 28000,
    marketValueUah: 34500,
    image: './images/items/pixel-9-pro.jpg',
  },
  {
    id: 'sell-new-watch',
    title: {
      uk: 'Casio F-91W (Новий в упаковці, партія)',
      en: 'Casio F-91W (Brand New Boxed)',
    },
    legality: 'legal_new',
    costUah: 650,
    marketValueUah: 1150,
    image: './images/items/casio-watch.jpg',
  },

  // ===== LEGAL OLD =====
  {
    id: 'sell-old-thinkpad',
    title: {
      uk: 'Старий ThinkPad X260 (Зі своєї полиці, робочий)',
      en: 'Old ThinkPad X260 (From My Closet, Working)',
    },
    legality: 'legal_old',
    costUah: 3500,
    marketValueUah: 6500,
    image: './images/items/thinkpad-x260.jpg',
  },
  {
    id: 'sell-old-bike',
    title: {
      uk: 'Міський велосипед (Б/У 3 роки, спустило колесо)',
      en: 'City Commuter Bike (3yo Used, Flat Tire)',
    },
    legality: 'legal_old',
    costUah: 2800,
    marketValueUah: 5600,
    image: './images/items/city-bike.jpg',
  },
  {
    id: 'sell-old-guitar',
    title: {
      uk: 'Акустична гітара Yamaha (Стара, без 1 струни)',
      en: 'Yamaha Acoustic Guitar (Old, Missing 1 String)',
    },
    legality: 'legal_old',
    costUah: 2100,
    marketValueUah: 4200,
    image: './images/items/acoustic-guitar.jpg',
  },

  // ===== GRAY / SKETCHY ("НЕ ДУЖЕ ЛЕГАЛЬНЕ / З ПІДВОХОМ") =====
  {
    id: 'sell-gray-macbook',
    title: {
      uk: 'MacBook Air M2 (З Європи, корпоративний MDM-обхід)',
      en: 'MacBook Air M2 (EU Surplus, MDM Bypass)',
    },
    legality: 'gray_sketchy',
    costUah: 16500,
    marketValueUah: 29000,
    image: './images/items/macbook-air-m2.jpg',
    hiddenFlaw: {
      uk: 'Висить корпоративний MDM-профіль — при скиданні заблокується!',
      en: 'Has a corporate MDM profile — locks on factory reset!',
    },
  },
  {
    id: 'sell-gray-rolex',
    title: {
      uk: 'Rolex Submariner «1:1 Люкс репліка» (Без документів)',
      en: 'Rolex Submariner "1:1 AAA Clone" (No Papers)',
    },
    legality: 'gray_sketchy',
    costUah: 3200,
    marketValueUah: 12000,
    image: './images/items/rolex-submariner-fake.jpg',
    hiddenFlaw: {
      uk: 'Це копія, а не швейцарський оригінал!',
      en: 'It is a replica, not a genuine Swiss Rolex!',
    },
  },
  {
    id: 'sell-gray-tiguan',
    title: {
      uk: 'VW Tiguan зі США («Ідеал» після аукціону, скручений VIN?)',
      en: 'VW Tiguan US Import ("Mint" Salvage Rebuild)',
    },
    legality: 'gray_sketchy',
    costUah: 410000,
    marketValueUah: 680000,
    image: './images/items/vw-tiguan.jpg',
    hiddenFlaw: {
      uk: 'Стріляли подушки безпеки на Copart, поставлені обманки!',
      en: 'Airbags deployed on Copart, replaced with resistors!',
    },
  },
  {
    id: 'sell-gray-gpu',
    title: {
      uk: 'RTX 3070 після криптоферми («Тільки YouTube дивились»)',
      en: 'Ex-Mining RTX 3070 ("Only Used for YouTube")',
    },
    legality: 'gray_sketchy',
    costUah: 6400,
    marketValueUah: 12000,
    image: './images/items/rtx-3070.jpg',
    hiddenFlaw: {
      uk: 'Майнила 2 роки 24/7, високий хотспот 94°C!',
      en: 'Mined 24/7 for 2 years, 94°C hotspot!',
    },
  },
];

export function buildPurchasedSellables(
  sessions: Record<string, NegotiationSession>,
  itemsById: Record<string, MarketplaceItem>
): SellableItem[] {
  const list: SellableItem[] = [];
  for (const s of Object.values(sessions)) {
    if (
      s.status === 'finished' &&
      s.outcome &&
      s.outcome.finalPriceUah > 0 &&
      s.outcome.type !== 'blocked' &&
      s.outcome.type !== 'snatched' &&
      s.outcome.type !== 'exposed'
    ) {
      const item = itemsById[s.itemId];
      if (!item) continue;
      list.push({
        id: `bought-${item.id}`,
        title: item.title,
        legality: item.condition === 'like_new' ? 'legal_new' : 'legal_old',
        costUah: s.outcome.finalPriceUah,
        marketValueUah: Math.round(item.priceUah * 1.12),
        image: item.image,
        fromPurchased: true,
      });
    }
  }
  return list;
}
