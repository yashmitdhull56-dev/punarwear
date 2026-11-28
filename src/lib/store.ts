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

const STORAGE_KEY = 'punarwear_state_v2';

interface StoreState {
  listings: Listing[];
  orders: Order[];
  returns: ReturnRequest[];
  sellers: SellerProfile[];
  settings: PlatformSettings;
  currentRole: UserRole;
  currentUserId: string;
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

  // 2. If Supabase is configured with real credentials, fetch live data from Supabase
  if (isSupabaseConfigured()) {
    try {
      const { data: dbListings, error: listingsErr } = await supabase
        .from('listings')
        .select('*')
        .order('created_at', { ascending: false });

      if (!listingsErr && dbListings) {
        // Map snake_case database rows to TypeScript Listing objects
        const formattedListings: Listing[] = dbListings.map((row: any) => ({
          id: row.id,
          sellerId: row.seller_id,
          title: row.title,
          description: row.description,
          category: row.category,
          subcategory: row.subcategory,
          brand: row.brand,
          size: row.size,
          genderFit: row.gender_fit,
          colour: row.colour,
          material: row.material,
          condition: row.condition,
          ageOfItem: row.age_of_item,
          price: Number(row.price),
          originalPrice: row.original_price ? Number(row.original_price) : undefined,
          status: row.status,
          rejectionReason: row.rejection_reason,
          removalReason: row.removal_reason,
          media: typeof row.media === 'string' ? JSON.parse(row.media) : row.media,
          shippingPaidBy: row.shipping_paid_by,
          viewsCount: row.views_count,
          likesCount: row.likes_count,
          createdAt: row.created_at,
          updatedAt: row.updated_at,
        }));
        globalState.listings = formattedListings;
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
          tier1Max: Number(dbSettings.tier1_max ?? 100),
          tier1Fee: Number(dbSettings.tier1_fee ?? 5),
          tier2Max: Number(dbSettings.tier2_max ?? 500),
          tier2Fee: Number(dbSettings.tier2_fee ?? 20),
          tier3Fee: Number(dbSettings.tier3_fee ?? 50),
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
    const newId = `pnr_${Date.now()}`;
    const newListing: Listing = {
      ...listing,
      id: newId,
      status: 'pending', // strict rule: all new listings start pending review
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      viewsCount: 0,
      likesCount: 0,
    };

    globalState.listings = [newListing, ...globalState.listings];
    notify();

    // Persist to Supabase if configured
    if (isSupabaseConfigured()) {
      try {
        await supabase.from('listings').insert({
          id: newId,
          seller_id: listing.sellerId,
          title: listing.title,
          description: listing.description,
          category: listing.category,
          subcategory: listing.subcategory,
          brand: listing.brand,
          size: listing.size,
          gender_fit: listing.genderFit,
          colour: listing.colour,
          material: listing.material,
          condition: listing.condition,
          age_of_item: listing.ageOfItem,
          price: listing.price,
          original_price: listing.originalPrice,
          status: 'pending',
          media: listing.media,
          shipping_paid_by: listing.shippingPaidBy,
        });
      } catch (err) {
        console.error('Failed to sync listing to Supabase:', err);
      }
    }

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
        await supabase
          .from('listings')
          .update({
            status,
            rejection_reason: status === 'rejected' ? reason : undefined,
            removal_reason: status === 'removed' ? reason : undefined,
            updated_at: new Date().toISOString(),
          })
          .eq('id', id);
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

    if (isSupabaseConfigured()) {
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
          shipping_address: orderData.shippingAddress,
          tracking_number: orderData.trackingNumber,
          courier_name: orderData.courierName,
          seller_payout_amount: payoutCalc.netPayout,
          payout_status: 'pending',
        });
      } catch (err) {
        console.error('Failed to sync order to Supabase:', err);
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
