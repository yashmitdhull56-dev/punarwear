import { PlatformSettings } from '@/types';

export const DEFAULT_PLATFORM_SETTINGS: PlatformSettings = {
  minListingPrice: 100,
  flatShippingFee: 70,
  returnWindowDays: 5,
  tier1Max: 100,
  tier1Fee: 5,
  tier2Max: 500,
  tier2Fee: 20,
  tier3Fee: 50,
};

/**
 * Calculates platform commission based on settings tiers:
 * - below Rs 100: Rs 5
 * - Rs 100 to Rs 500: Rs 20
 * - above Rs 500: Rs 50
 */
export function calculateCommission(
  itemPrice: number,
  settings: PlatformSettings = DEFAULT_PLATFORM_SETTINGS
): number {
  if (itemPrice < settings.tier1Max) {
    return settings.tier1Fee;
  }
  if (itemPrice <= settings.tier2Max) {
    return settings.tier2Fee;
  }
  return settings.tier3Fee;
}

export interface PayoutBreakdown {
  itemPrice: number;
  commission: number;
  shippingDeduction: number;
  returnShippingDeduction: number;
  netPayout: number;
  shippingPaidBy: 'seller' | 'buyer';
}

/**
 * Calculate net seller payout:
 * Seller payout = item price - commission - shipping fee (if seller pays) - return shipping (if approved return was seller's fault)
 */
export function calculateSellerPayout(params: {
  itemPrice: number;
  shippingPaidBy: 'seller' | 'buyer';
  shippingFee: number;
  returnApprovedSellerFault?: boolean;
  settings?: PlatformSettings;
}): PayoutBreakdown {
  const {
    itemPrice,
    shippingPaidBy,
    shippingFee,
    returnApprovedSellerFault = false,
    settings = DEFAULT_PLATFORM_SETTINGS,
  } = params;

  const commission = calculateCommission(itemPrice, settings);
  const shippingDeduction = shippingPaidBy === 'seller' ? shippingFee : 0;
  const returnShippingDeduction = returnApprovedSellerFault ? shippingFee : 0;

  const netPayout = Math.max(
    0,
    itemPrice - commission - shippingDeduction - returnShippingDeduction
  );

  return {
    itemPrice,
    commission,
    shippingDeduction,
    returnShippingDeduction,
    netPayout,
    shippingPaidBy,
  };
}

