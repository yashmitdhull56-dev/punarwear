import { Address } from '@/types';

export interface CreateShipmentInput {
  orderId: string;
  orderDate: string;
  pickupAddress: Address;
  deliveryAddress: Address;
  itemDetails: {
    title: string;
    sku: string;
    price: number;
    quantity: number;
  };
  weightKg?: number; // default ~0.5kg for clothes
  dimensionsCm?: {
    length: number;
    breadth: number;
    height: number;
  };
}

export interface ShipmentResult {
  success: boolean;
  trackingNumber: string;
  courierName: string;
  shipmentId: string;
  labelUrl?: string;
  manifestUrl?: string;
  estimatedDelivery?: string;
  errorMessage?: string;
}

export interface TrackingActivity {
  date: string;
  status: string;
  location: string;
  description: string;
}

export interface TrackingInfo {
  trackingNumber: string;
  courierName: string;
  currentStatus: 'pickup_scheduled' | 'picked_up' | 'in_transit' | 'out_for_delivery' | 'delivered';
  location: string;
  activities: TrackingActivity[];
}

export interface ShippingProvider {
  name: string;
  createShipment(input: CreateShipmentInput): Promise<ShipmentResult>;
  schedulePickup(shipmentId: string, pickupDate: string): Promise<{ success: boolean; pickupToken: string }>;
  getTracking(trackingNumber: string): Promise<TrackingInfo>;
  cancelShipment(shipmentId: string): Promise<{ success: boolean }>;
}

