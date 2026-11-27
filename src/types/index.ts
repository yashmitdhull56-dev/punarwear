export type UserRole = 'buyer' | 'seller' | 'admin';

export interface Address {
  fullName: string;
  phone: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  state: string;
  pincode: string;
  landmark?: string;
}

export type ListingStatus = 'draft' | 'pending' | 'live' | 'sold' | 'removed' | 'rejected';
export type ItemCondition = 'New with tags' | 'Like new' | 'Good' | 'Fair';
export type ItemAge = 'Under 6 months' | '6-12 months' | '1-2 years' | '2+ years';
export type ItemCategory = 'Women' | 'Men' | 'Ethnic' | 'Kids' | 'Vintage';
export type ItemSize = 'XS' | 'S' | 'M' | 'L' | 'XL' | 'XXL' | 'Free Size';
export type ItemGenderFit = 'Women' | 'Men' | 'Unisex' | 'Girls' | 'Boys';

export interface RawMediaChecklist {
  frontPhoto: string;
  backPhoto: string;
  brandTagPhoto: string;
  flawOrProofPhoto: string;
  naturalLightVideo: string;
  extraPhotos?: string[];
}

export interface Listing {
  id: string;
  sellerId: string; // HIDDEN from public/buyer API & views
  title: string;
  description: string;
  category: ItemCategory;
  subcategory: string;
  brand?: string;
  size: ItemSize;
  genderFit: ItemGenderFit;
  colour: string;
  material: string;
  condition: ItemCondition;
  ageOfItem: ItemAge;
  price: number;
  originalPrice?: number;
  status: ListingStatus;
  rejectionReason?: string;
  removalReason?: string;
  media: RawMediaChecklist;
  shippingPaidBy: 'seller' | 'buyer'; // from seller's preference
  createdAt: string;
  updatedAt: string;
  viewsCount?: number;
  likesCount?: number;
}

// Buyer-safe listing (guarantees NO seller information is leaked)
export type PublicListing = Omit<Listing, 'sellerId' | 'rejectionReason' | 'removalReason'>;

export type OrderStatus =
  | 'placed'
  | 'paid'
  | 'pickup_scheduled'
  | 'picked_up'
  | 'delivered'
  | 'return_window'
  | 'payout_eligible'
  | 'paid_out'
  | 'return_requested'
  | 'return_approved'
  | 'return_rejected'
  | 'refunded';

export type PayoutStatus = 'pending' | 'eligible' | 'paid' | 'withheld';

export interface Order {
  id: string;
  buyerId: string;
  listingId: string;
  listing: PublicListing;
  itemPrice: number;
  shippingFee: number;
  shippingPaidBy: 'seller' | 'buyer';
  commissionAmount: number;
  totalAmountPaid: number;
  status: OrderStatus;
  shippingAddress: Address;
  pickupAddress?: Address;
  trackingNumber?: string;
  courierName?: string;
  deliveredAt?: string;
  returnWindowEndsAt?: string;
  sellerPayoutAmount: number;
  payoutStatus: PayoutStatus;
  payoutReferenceId?: string;
  paidOutAt?: string;
  paymentId?: string;
  paymentOrderId?: string;
  createdAt: string;
  updatedAt: string;
}

export type ReturnReason =
  | 'not_as_described'
  | 'wrong_item'
  | 'counterfeit_or_flawed'
  | 'undisclosed_damage';

export interface ReturnRequest {
  id: string;
  orderId: string;
  buyerId: string;
  reason: ReturnReason;
  notes: string;
  photos: string[];
  unboxingVideoUrl: string;
  status: 'pending' | 'approved' | 'rejected';
  sellerFault?: boolean;
  adminNotes?: string;
  createdAt: string;
  resolvedAt?: string;
}

export interface SellerProfile {
  id: string;
  userId: string;
  businessOrDisplayName?: string;
  phone: string;
  pickupAddress: Address;
  payoutType: 'upi' | 'bank_account';
  payoutUpiId?: string;
  payoutBankDetails?: {
    accountHolderName: string;
    accountNumber: string;
    ifscCode: string;
    bankName: string;
  };
  shippingPreference: 'seller' | 'buyer'; // "I pay" vs "Buyer pays"
  warningsCount: number;
  isSuspended: boolean;
  suspensionReason?: string;
  createdAt: string;
}

export interface SellerWarning {
  id: string;
  sellerId: string;
  reason: string;
  issuedAt: string;
  issuedByAdmin: string;
}

export interface PlatformSettings {
  minListingPrice: number; // default 100
  flatShippingFee: number; // default 70
  returnWindowDays: number; // default 5
  tier1Max: number; // default 100
  tier1Fee: number; // default 5
  tier2Max: number; // default 500
  tier2Fee: number; // default 20
  tier3Fee: number; // default 50
}

