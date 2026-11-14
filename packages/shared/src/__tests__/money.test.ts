import { buyerFee, formatPence, formatRateBps, priceBreakdown, type FeeConfig } from '../money';

// Test values only — the live config comes from the server.
const fivePercent: FeeConfig = { rateBps: 500, minimumPence: 0 };
const withMinimum: FeeConfig = { rateBps: 500, minimumPence: 70 };

describe('buyerFee', () => {
  it('applies the rate (matches Figma: £24.00 → £1.20)', () => {
    expect(buyerFee(2400, fivePercent)).toBe(120);
  });

  it('rounds half up to the nearest penny', () => {
    expect(buyerFee(1010, fivePercent)).toBe(51); // 50.5 → 51
    expect(buyerFee(1009, fivePercent)).toBe(50); // 50.45 → 50
    expect(buyerFee(1, fivePercent)).toBe(0); // 0.05 → 0
    expect(buyerFee(10, fivePercent)).toBe(1); // 0.5 → 1
  });

  it('never charges less than the fixed minimum', () => {
    expect(buyerFee(1000, withMinimum)).toBe(70); // 50p < 70p minimum
    expect(buyerFee(2000, withMinimum)).toBe(100); // above minimum
    expect(buyerFee(1400, withMinimum)).toBe(70); // exactly at minimum
  });

  it('charges nothing on a free item', () => {
    expect(buyerFee(0, withMinimum)).toBe(0);
  });

  it('handles large prices without float error', () => {
    expect(buyerFee(99_999_99, fivePercent)).toBe(500_000); // £99,999.99 → £5,000.00
  });

  it('rejects non-integer, negative or unsafe amounts', () => {
    expect(() => buyerFee(12.5, fivePercent)).toThrow(RangeError);
    expect(() => buyerFee(-1, fivePercent)).toThrow(RangeError);
    expect(() => buyerFee(Number.MAX_SAFE_INTEGER + 1, fivePercent)).toThrow(RangeError);
    expect(() => buyerFee(NaN, fivePercent)).toThrow(RangeError);
  });

  it('rejects an invalid config', () => {
    expect(() => buyerFee(1000, { rateBps: -1, minimumPence: 0 })).toThrow(RangeError);
    expect(() => buyerFee(1000, { rateBps: 10_001, minimumPence: 0 })).toThrow(RangeError);
    expect(() => buyerFee(1000, { rateBps: 5.5, minimumPence: 0 })).toThrow(RangeError);
    expect(() => buyerFee(1000, { rateBps: 500, minimumPence: -5 })).toThrow(RangeError);
  });
});

describe('priceBreakdown', () => {
  it('matches the Figma checkout: £24.00 + £1.20 + £2.89 = £28.09', () => {
    expect(priceBreakdown(2400, fivePercent, 289)).toEqual({
      itemPence: 2400,
      buyerFeePence: 120,
      postagePence: 289,
      totalPence: 2809,
    });
  });

  it('excludes postage until a delivery method is known', () => {
    expect(priceBreakdown(2400, fivePercent)).toMatchObject({
      postagePence: null,
      totalPence: 2520,
    });
  });

  it('treats free meet-up postage as zero', () => {
    expect(priceBreakdown(2400, fivePercent, 0).totalPence).toBe(2520);
  });

  it('rejects invalid postage', () => {
    expect(() => priceBreakdown(2400, fivePercent, -1)).toThrow(RangeError);
  });
});

describe('formatting', () => {
  it('formats pence as en-GB pounds', () => {
    expect(formatPence(2809)).toBe('£28.09');
    expect(formatPence(0)).toBe('£0.00');
    expect(formatPence(1234567)).toBe('£12,345.67');
  });

  it('formats fee rates', () => {
    expect(formatRateBps(500)).toBe('5%');
    expect(formatRateBps(450)).toBe('4.5%');
  });
});
