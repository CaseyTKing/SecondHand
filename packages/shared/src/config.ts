/**
 * Product identity. "SecondHand" is a placeholder — rename here and nowhere else.
 */
export const APP_NAME = 'SecondHand';

/** Launch market. GBP only for MVP. */
export const CURRENCY = 'GBP' as const;
export const LOCALE = 'en-GB' as const;

/** Users must be 18+ (Stripe Connect payouts, Online Safety Act risk). */
export const MIN_AGE = 18;
