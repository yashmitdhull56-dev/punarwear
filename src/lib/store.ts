'use client';

import { useState, useEffect } from 'react';
import {
  Listing,
  PublicListing,
  Order,
  ReturnRequest,
  SellerProfile,
  PlatformSettings,
  UserRole,
  OrderStatus,
} from '@/types';
import {
  SAMPLE_LISTINGS,
  SAMPLE_ORDERS,
  SAMPLE_RETURNS,
  SAMPLE_SELLER_PROFILE,
  SAMPLE_SELLER_PROFILE_2,
  INITIAL_SETTINGS,
} from './mock-data';
import { calculateSellerPayout } from './commission';

const STORAGE_KEY = 'punarwear_state_v1';

interface StoreState {
  listings: Listing[];
  orders: Order[];
  returns: ReturnRequest[];
  sellers: SellerProfile[];
  settings: PlatformSettings;
  currentRole: UserRole;
  currentUserId: string;
}

const initialState: StoreState = {
  listings: SAMPLE_LISTINGS,
  orders: SAMPLE_ORDERS,
  returns: SAMPLE_RETURNS,
  sellers: [SAMPLE_SELLER_PROFILE, SAMPLE_SELLER_PROFILE_2],
  settings: INITIAL_SETTINGS,
  currentRole: 'buyer',
  currentUserId: 'buyer_neha',
};

// Singleton in-memory state for client-side reactivity
let globalState: StoreState = initialState;
const listeners = new Set<(state: StoreState) => void>();

function notify() {
  if (typeof window !== 'undefined') {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(globalState));
    } catch {
      // ignore
    }
  }
  listeners.forEach((listener) => listener({ ...globalState }));
}

export function initializeStore() {
  if (typeof window === 'undefined') return;
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      globalState = { ...initialState, ...JSON.parse(saved) };
    }
  } catch {
    globalState = initialState;
  }
}

export function useStore() {
  const [state, setState] = useState<StoreState>(globalState);

  useEffect(() => {
    initializeStore();
    setState(globalState);

    const handler = (newState: StoreState) => {
      setState(newState);
    };
    listeners.add(handler);
    return () => {
      listeners.delete(handler);
    };
  }, []);

  // Safe listings accessor that strips sellerId and admin fields for buyers
  const getPublicListings = (): PublicListing[] => {
    return state.listings
      .filter((item) => item.status === 'live')
      .map(({ sellerId, rejectionReason, removalReason, ...publicFields }) => publicFields);
  };

  const getPublicListingById = (id: string): PublicListing | undefined => {
    const item = state.listings.find((l) => l.id === id);
    if (!item) return undefined;
    const { sellerId, rejectionReason, removalReason, ...publicFields } = item;
    return publicFields;
  };

  const getSellerListings = (sellerId: string): Listing[] => {
    return state.listings.filter((l) => l.sellerId === sellerId);
  };

  const addListing = (listing: Omit<Listing, 'id' | 'createdAt' | 'updatedAt' | 'viewsCount' | 'likesCount'>): Listing => {
    const newListing: Listing = {
      ...listing,
      id: `pnr-${Date.now()}`,
      status: 'pending', // strict rule: all new listings start pending review
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      viewsCount: 0,
      likesCount: 0,
    };
    globalState.listings = [newListing, ...globalState.listings];
    notify();
    return newListing;
  };

  const updateListingStatus = (id: string, status: Listing['status'], reason?: string) => {
    globalState.listings = globalState.listings.map((item) => {
      if (item.id === id) {
        return {
          ...item,
          status,
          rejectionReason: status === 'rejected' ? reason : item.rejectionReason,
          removalReason: status === 'removed' ? reason : item.removalReason,
          updatedAt: new Date().toISOString(),
        };
      }
      return item;
    });
    notify();
  };

  const createOrder = (orderData: Omit<Order, 'id' | 'createdAt' | 'updatedAt' | 'sellerPayoutAmount' | 'payoutStatus'>): Order => {
    const payoutCalc = calculateSellerPayout({
      itemPrice: orderData.itemPrice,
      shippingPaidBy: orderData.shippingPaidBy,
      shippingFee: orderData.shippingFee,
      settings: state.settings,
    });

    const newOrder: Order = {
      ...orderData,
      id: `ord_${Date.now()}`,
      sellerPayoutAmount: payoutCalc.netPayout,
      payoutStatus: 'pending',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    // Mark listing as sold
    globalState.listings = globalState.listings.map((l) =>
      l.id === orderData.listingId ? { ...l, status: 'sold', updatedAt: new Date().toISOString() } : l
    );

    globalState.orders = [newOrder, ...globalState.orders];
    notify();
    return newOrder;
  };

  const updateOrderStatus = (orderId: string, status: OrderStatus) => {
    const now = new Date();
    globalState.orders = globalState.orders.map((ord) => {
      if (ord.id === orderId) {
        let deliveredAt = ord.deliveredAt;
        let returnWindowEndsAt = ord.returnWindowEndsAt;
        let payoutStatus = ord.payoutStatus;

        if (status === 'delivered') {
          deliveredAt = now.toISOString();
          // 5 days return window
          returnWindowEndsAt = new Date(now.getTime() + state.settings.returnWindowDays * 86400000).toISOString();
        }

        if (status === 'payout_eligible') {
          payoutStatus = 'eligible';
        } else if (status === 'paid_out') {
          payoutStatus = 'paid';
        }

        return {
          ...ord,
          status,
          deliveredAt,
          returnWindowEndsAt,
          payoutStatus,
          updatedAt: now.toISOString(),
        };
      }
      return ord;
    });
    notify();
  };

  const requestReturn = (data: {
    orderId: string;
    reason: ReturnRequest['reason'];
    notes: string;
    photos: string[];
    unboxingVideoUrl: string;
  }): ReturnRequest => {
    const newReturn: ReturnRequest = {
      id: `ret_${Date.now()}`,
      orderId: data.orderId,
      buyerId: state.currentUserId,
      reason: data.reason,
      notes: data.notes,
      photos: data.photos,
      unboxingVideoUrl: data.unboxingVideoUrl,
      status: 'pending',
      createdAt: new Date().toISOString(),
    };

    globalState.returns = [newReturn, ...globalState.returns];
    // update order state to return_requested
    updateOrderStatus(data.orderId, 'return_requested');
    notify();
    return newReturn;
  };

  const resolveReturn = (returnId: string, approved: boolean, sellerFault: boolean, adminNotes?: string) => {
    const ret = globalState.returns.find((r) => r.id === returnId);
    if (!ret) return;

    globalState.returns = globalState.returns.map((r) =>
      r.id === returnId
        ? {
            ...r,
            status: approved ? 'approved' : 'rejected',
            sellerFault,
            adminNotes,
            resolvedAt: new Date().toISOString(),
          }
        : r
    );

    if (approved) {
      updateOrderStatus(ret.orderId, 'return_approved');
      // If approved and seller fault, recalculate payout if anything is to be deducted/withheld
      if (sellerFault) {
        globalState.orders = globalState.orders.map((o) => {
          if (o.id === ret.orderId) {
            return {
              ...o,
              sellerPayoutAmount: 0,
              payoutStatus: 'withheld',
            };
          }
          return o;
        });
      }
    } else {
      updateOrderStatus(ret.orderId, 'return_rejected');
    }

    notify();
  };

  const issueSellerWarning = (sellerId: string, reason: string) => {
    globalState.sellers = globalState.sellers.map((s) => {
      if (s.id === sellerId) {
        const warningsCount = s.warningsCount + 1;
        const isSuspended = warningsCount >= 3 ? true : s.isSuspended;
        return {
          ...s,
          warningsCount,
          isSuspended,
          suspensionReason: isSuspended ? `Suspended automatically after 3 policy warnings: ${reason}` : s.suspensionReason,
        };
      }
      return s;
    });
    notify();
  };

  const toggleSellerSuspension = (sellerId: string, isSuspended: boolean, reason?: string) => {
    globalState.sellers = globalState.sellers.map((s) =>
      s.id === sellerId
        ? {
            ...s,
            isSuspended,
            suspensionReason: isSuspended ? reason || 'Suspended by Punarwear Admin' : undefined,
          }
        : s
    );
    notify();
  };

  const markPayoutAsPaid = (orderId: string, referenceId: string) => {
    globalState.orders = globalState.orders.map((ord) => {
      if (ord.id === orderId) {
        return {
          ...ord,
          status: 'paid_out',
          payoutStatus: 'paid',
          payoutReferenceId: referenceId,
          paidOutAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };
      }
      return ord;
    });
    notify();
  };

  const updateSettings = (newSettings: Partial<PlatformSettings>) => {
    globalState.settings = { ...globalState.settings, ...newSettings };
    notify();
  };

  const updateSellerProfile = (sellerId: string, updates: Partial<SellerProfile>) => {
    globalState.sellers = globalState.sellers.map((s) => (s.id === sellerId ? { ...s, ...updates } : s));
    notify();
  };

  const setRole = (role: UserRole) => {
    globalState.currentRole = role;
    if (role === 'buyer') {
      globalState.currentUserId = 'buyer_neha';
    } else if (role === 'seller') {
      globalState.currentUserId = 'seller_001';
    } else {
      globalState.currentUserId = 'admin_super';
    }
    notify();
  };

  return {
    ...state,
    getPublicListings,
    getPublicListingById,
    getSellerListings,
    addListing,
    updateListingStatus,
    createOrder,
    updateOrderStatus,
    requestReturn,
    resolveReturn,
    issueSellerWarning,
    toggleSellerSuspension,
    markPayoutAsPaid,
    updateSettings,
    updateSellerProfile,
    setRole,
  };
}

