import { EVENT_PRICES, NEWS_PRICE, AD_PLANS } from './site-config.ts';
export type Product = 'news' | 'acesso' | 'empreendedor' | 'vip' | 'ad_basico' | 'ad_premium';
export function priceFor(product: Product): number | null {
  if (product === 'news') return NEWS_PRICE;
  if (product === 'ad_basico') return AD_PLANS.basico.valor;
  if (product === 'ad_premium') return AD_PLANS.premium.valor;
  return EVENT_PRICES[product];
}
export function successPath(product: Product) {
  return product === 'news' ? '/obrigado' : product.startsWith('ad_') ? '/anuncio-enviado' : '/acesso-confirmado';
}
export function canPublishAd(ad: { status: string; payment_status: string; starts_at: string | null; ends_at: string | null }, now = Date.now()) {
  return ad.status === 'aprovado' && ad.payment_status === 'approved' && Boolean(ad.starts_at && ad.ends_at) && new Date(ad.starts_at ?? '').getTime() <= now && new Date(ad.ends_at ?? '').getTime() > now;
}
export function verifiedAmount(expected: number, payment: { status: string; transaction_amount: number; currency_id: string }) {
  return payment.status === 'approved' && payment.currency_id === 'BRL' && Math.round(payment.transaction_amount * 100) === Math.round(expected * 100);
}
