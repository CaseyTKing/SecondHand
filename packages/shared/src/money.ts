import { CURRENCY, LOCALE } from './config';

/**
 * All money is integer pence. Never use floats for money.
 */
export type Pence = number & { readonly __brand?: 'Pence' };

/**
 * Buyer fee configuration. The live values come from the server-side
 * `fee_config` table — this module NEVER hard-codes a rate or minimum.
 *
 * - `rateBps`: fee rate in basis points (500 = 5%). VAT-inclusive.
 * - `minimumPence`: fixed minimum fee in pence (TBD — see docs/LOG.md).
 */
export interface FeeConfig {
  rateBps: number;
  minimumPence: Pence;
}

export interface PriceBreakdown {
  itemPence: Pence;
  buyerFeePence: Pence;
  /** null until a delivery method is chosen; all-in total then excludes postage. */
  postagePence: Pence | null;
  totalPence: Pence;
}

function assertPence(value: number, label: string): void {
  if (!Number.isSafeInteger(value) || value < 0) {
    throw new RangeError(`${label} must be a non-negative integer number of pence, got ${value}`);
  }
}

function assertFeeConfig(config: FeeConfig): void {
  if (!Number.isSafeInteger(config.rateBps) || config.rateBps < 0 || config.rateBps > 10_000) {
    throw new RangeError(`rateBps must be an integer between 0 and 10000, got ${config.rateBps}`);
  }
  assertPence(config.minimumPence, 'minimumPence');
}

/**
 * Buyer fee for an item price: rate applied with round-half-up to the nearest
 * penny, never less than the fixed minimum. Free items (0p) pay no fee.
 *
 * Integer-only arithmetic: (price × bps + 5000) ÷ 10000, floored.
 */
export function buyerFee(itemPence: Pence, config: FeeConfig): Pence {
  assertPence(itemPence, 'itemPence');
  assertFeeConfig(config);
  if (itemPence === 0) return 0;
  const percentageFee = Math.floor((itemPence * config.rateBps + 5_000) / 10_000);
  return Math.max(percentageFee, config.minimumPence);
}

/**
 * The all-in breakdown shown on cards, item pages and checkout.
 * Sellers keep 100% of `itemPence`.
 */
export function priceBreakdown(
  itemPence: Pence,
  config: FeeConfig,
  postagePence: Pence | null = null,
): PriceBreakdown {
  if (postagePence !== null) assertPence(postagePence, 'postagePence');
  const buyerFeePence = buyerFee(itemPence, config);
  return {
    itemPence,
    buyerFeePence,
    postagePence,
    totalPence: itemPence + buyerFeePence + (postagePence ?? 0),
  };
}

const gbp = new Intl.NumberFormat(LOCALE, { style: 'currency', currency: CURRENCY });

/** 2409 → "£24.09" */
export function formatPence(pence: Pence): string {
  assertPence(pence, 'pence');
  return gbp.format(pence / 100);
}

/** Fee rate for display, e.g. 500 → "5%", 450 → "4.5%". */
export function formatRateBps(rateBps: number): string {
  return `${new Intl.NumberFormat(LOCALE, { maximumFractionDigits: 2 }).format(rateBps / 100)}%`;
}
