import { ShippingProvider } from './types';
import { NimbusPostProvider } from './nimbuspost';

let providerInstance: ShippingProvider | null = null;

export function getShippingProvider(): ShippingProvider {
  if (!providerInstance) {
    providerInstance = new NimbusPostProvider();
  }
  return providerInstance;
}

export * from './types';
export * from './nimbuspost';
