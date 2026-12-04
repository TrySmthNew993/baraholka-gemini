import type { Currency } from '../types/game';

/** Fixed exchange rate for clean, consistent game pricing: 1 EUR = 45 UAH */
export const UAH_PER_EUR = 45;

export function uahToCurrency(uah: number, currency: Currency): number {
  if (currency === 'UAH') return Math.round(uah);
  return Math.max(1, Math.round(uah / UAH_PER_EUR));
}

export function currencyToUah(amount: number, currency: Currency): number {
  if (currency === 'UAH') return Math.round(amount);
  return Math.round(amount * UAH_PER_EUR);
}

export function formatPrice(uah: number, currency: Currency): string {
  if (uah <= 0) {
    return currency === 'UAH' ? '0 ₴' : '€0';
  }
  if (currency === 'UAH') {
    const rounded = Math.round(uah);
    return `${rounded.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ')} ₴`;
  }
  const eur = Math.max(1, Math.round(uah / UAH_PER_EUR));
  return `€${eur.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ')}`;
}

export function formatSavings(uah: number, currency: Currency): string {
  if (uah <= 0) return formatPrice(0, currency);
  return formatPrice(uah, currency);
}

export function getOfferStep(baseUah: number, currency: Currency): number {
  if (currency === 'EUR') {
    const eur = uahToCurrency(baseUah, 'EUR');
    if (eur >= 50000) return 1000;
    if (eur >= 10000) return 250;
    if (eur >= 2000) return 50;
    if (eur >= 200) return 5;
    if (eur >= 60) return 2;
    return 1;
  }
  if (baseUah >= 2000000) return 25000;
  if (baseUah >= 500000) return 10000;
  if (baseUah >= 100000) return 2500;
  if (baseUah >= 10000) return 200;
  if (baseUah >= 3000) return 100;
  return 50;
}
