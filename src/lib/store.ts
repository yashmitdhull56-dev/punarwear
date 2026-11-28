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
import { INITIAL_SETTINGS } from './mock-data';
import { calculateSellerPayout } from './commission';
import { supabase, isSupabaseConfigured } from './supabase/client';
import { isAdminEmail } from './auth-helpers';

const STORAGE_KEY = 'punarwear_state_v2';

interface StoreState {
  listings: Listing[];
  orders: Order[];
  returns: ReturnRequest[];
  sellers: SellerProfile[];
  settings: PlatformSettings;
  currentRole: UserRole;
  currentUserId: string;
  mySellerId: string | null;
  isLoaded: boolean;
}

// Clean production initial state with ZERO fake products or demo data
const initialState: StoreState = {
  listings: [],
  orders: [],
  returns: [],
  sellers: [],
  settings: INITIAL_SETTINGS,
  currentRole: 'buyer',
  currentUserId: 'usr_guest',
  mySellerId: null,
  isLoaded: false,
};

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

export async function initializeStore() {
  if (typeof window === 'undefined') return;

  // 1. Try local storage first for instant render
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      globalState = {
        ...initialState,
        ...parsed,
        isLoaded: true,
      };
    } else {
      globalState = { ...initialState, isLoaded: true };
    }
  } catch {
    globalState = { ...initialState, isLoaded: true };
  }

  // 2. Fetch live listings from API (using admin mode if logged in as admin)
  if (isSupabaseConfigured()) {
    try {
      let userEmail = localStorage.getItem('punarwear_user_email') || '';
      const { data: sessionData } = await supabase.auth.getSession();
      if (sessionData?.session?.user?.email) {
        userEmail = sessionData.session.user.email;
        globalState.currentUserId = sessionData.session.user.id;
      }

      const isAdmin = isAdminEmail(userEmail);
      const res = await fetch(isAdmin ? '/api/listings?admin=true' : '/api/listings', {
        headers: userEmail ? { 'x-user-email': userEmail } : undefined,
      });
      if (res.ok) {
        const json = await res.json();
        if (json.success && Array.isArray(json.listings)) {
          globalState.listings = json.listings;
          if (json.mySellerId) {
            globalState.mySellerId = json.mySellerId;
          }
        }
      }

      // Fetch platform settings from Supabase if present
      const { data: dbSettings } = await supabase
        .from('platform_settings')
        .select('*')
        .single();

      if (dbSettings) {
        globalState.settings = {
          minListingPrice: Number(dbSettings.min_listing_price ?? 100),
          flatShippingFee: Number(dbSettings.flat_shipping_fee ?? 70),
          returnWindowDays: Number(dbSettings.return_window_days ?? 5),
          tier1Max: Number(dbSettings.tier_1_max ?? dbSettings.tier1_max ?? 100),
          tier1Fee: Number(dbSettings.tier_1_fee ?? dbSettings.tier1_fee ?? 5),
          tier2Max: Number(dbSettings.tier_2_max ?? dbSettings.tier2_max ?? 500),
          tier2Fee: Number(dbSettings.tier_2_fee ?? dbSettings.tier2_fee ?? 20),
          tier3Fee: Number(dbSettings.tier_3_fee ?? dbSettings.tier3_fee ?? 50),
        };
      }
    } catch (e) {
      console.warn('Supabase initial fetch skipped or failed:', e);
    }
  }

  notify();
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

  const addListing = async (
    listing: Omit<Listing, 'id' | 'createdAt' | 'updatedAt' | 'viewsCount' | 'likesCount'>
  ): Promise<Listing> => {
    let savedListing: Listing | null = null;

    if (isSupabaseConfigured()) {
      try {
        const userEmail = typeof window !== 'undefined' ? localStorage.getItem('punarwear_user_email') || undefined : undefined;
        const { data: sessionData } = await supabase.auth.getSession();
        const userId = sessionData?.session?.user?.id || globalState.currentUserId;

        const res = await fetch('/api/listings', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            ...listing,
            userId,
            userEmail: sessionData?.session?.user?.email || userEmail,
          }),
        });
        const json = await res.json();
        if (res.ok && json.success && json.listing) {
          savedListing = json.listing;
          if (json.sellerProfileId) {
            globalState.mySellerId = json.sellerProfileId;
          }
        } else {
          throw new Error(json.error || 'Failed to save listing to database.');
        }
      } catch (err: any) {
        console.error('Failed to sync listing to Supabase:', err);
        throw err;
      }
    }

    const newListing: Listing = savedListing || {
      ...listing,
      id: `pnr_${Date.now()}`,
      status: 'pending',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      viewsCount: 0,
      likesCount: 0,
    };

    globalState.listings = [newListing, ...globalState.listings];
    notify();

    return newListing;
  };

  const updateListingStatus = async (id: string, status: Listing['status'], reason?: string) => {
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

    if (isSupabaseConfigured()) {
      try {
        let userEmail = typeof window !== 'undefined' ? localStorage.getItem('punarwear_user_email') || '' : '';
        const { data: sessionData } = await supabase.auth.getSession();
        if (sessionData?.session?.user?.email) {
          userEmail = sessionData.session.user.email;
        }

        await fetch('/api/listings', {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json',
            'x-user-email': userEmail,
          },
          body: JSON.stringify({ id, status, reason }),
        });
      } catch (err) {
        console.error('Failed to update listing in Supabase:', err);
      }
    }
  };

  const createOrder = (
    orderData: Omit<Order, 'id' | 'createdAt' | 'updatedAt' | 'sellerPayoutAmount' | 'payoutStatus'>
  ): Order => {
    const payoutCalc = calculateSellerPayout({
      itemPrice: orderData.itemPrice,
      shippingPaidBy: orderData.shippingPaidBy,
      shippingFee: orderData.shippingFee,
      settings: state.settings,
    });

    const orderId = typeof crypto !== 'undefined' && crypto.randomUUID ? crypto.randomUUID() : `ord_${Date.now()}`;
    const newOrder: Order = {
      ...orderData,
      id: orderId,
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

    if (isSupabaseConfigured()) {
      const isUuid = (v?: string) => Boolean(v && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(v));
      if (isUuid(orderData.buyerId) && isUuid(orderData.listingId)) {
        try {
          supabase.from('orders').insert({
            id: newOrder.id,
            buyer_id: orderData.buyerId,
            listing_id: orderData.listingId,
            item_price: orderData.itemPrice,
            shipping_fee: orderData.shippingFee,
            shipping_paid_by: orderData.shippingPaidBy,
            commission_amount: orderData.commissionAmount,
            total_amount_paid: orderData.totalAmountPaid,
            status: 'paid',
            shipping_full_name: orderData.shippingAddress.fullName,
            shipping_phone: orderData.shippingAddress.phone,
            shipping_address_line1: orderData.shippingAddress.addressLine1,
            shipping_address_line2: orderData.shippingAddress.addressLine2 || null,
            shipping_city: orderData.shippingAddress.city,
            shipping_state: orderData.shippingAddress.state,
            shipping_pincode: orderData.shippingAddress.pincode,
            tracking_number: orderData.trackingNumber || null,
            courier_name: orderData.courierName || null,
            seller_payout_amount: payoutCalc.netPayout,
            payout_status: 'pending',
          });
        } catch (err) {
          console.error('Failed to sync order to Supabase:', err);
        }
      }
    }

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

    if (isSupabaseConfigured()) {
      try {
        supabase.from('orders').update({ status, updated_at: now.toISOString() }).eq('id', orderId);
      } catch (err) {
        console.error('Failed to sync order update to Supabase:', err);
      }
    }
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
    updateOrderStatus(data.orderId, 'return_requested');
    notify();

    if (isSupabaseConfigured()) {
      try {
        supabase.from('return_requests').insert({
          id: newReturn.id,
          order_id: data.orderId,
          buyer_id: state.currentUserId,
          reason: data.reason,
          notes: data.notes,
          photos: data.photos,
          unboxing_video_url: data.unboxingVideoUrl,
          status: 'pending',
        });
      } catch (err) {
        console.error('Failed to sync return request to Supabase:', err);
      }
    }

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
          suspensionReason: isSuspended
            ? `Suspended automatically after 3 policy warnings: ${reason}`
            : s.suspensionReason,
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
    const existingIndex = globalState.sellers.findIndex((s) => s.id === sellerId);
    if (existingIndex >= 0) {
      globalState.sellers[existingIndex] = { ...globalState.sellers[existingIndex], ...updates };
    } else {
      const newSeller: SellerProfile = {
        id: sellerId,
        userId: globalState.currentUserId,
        businessOrDisplayName: updates.businessOrDisplayName || 'Seller',
        phone: updates.phone || '',
        pickupAddress: updates.pickupAddress || {
          fullName: updates.businessOrDisplayName || '',
          phone: updates.phone || '',
          addressLine1: '',
          city: '',
          state: '',
          pincode: '',
        },
        payoutType: updates.payoutType || 'upi',
        payoutUpiId: updates.payoutUpiId,
        payoutBankDetails: updates.payoutBankDetails,
        shippingPreference: updates.shippingPreference || 'buyer',
        warningsCount: 0,
        isSuspended: false,
        createdAt: new Date().toISOString(),
      };
      globalState.sellers = [newSeller, ...globalState.sellers];
    }
    notify();
  };

  const setRole = (role: UserRole) => {
    globalState.currentRole = role;
    if (role === 'buyer') {
      globalState.currentUserId = 'usr_buyer';
    } else if (role === 'seller') {
      globalState.currentUserId = 'usr_seller';
    } else {
      globalState.currentUserId = 'usr_admin';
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
