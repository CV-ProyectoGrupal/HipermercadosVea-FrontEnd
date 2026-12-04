import { Injectable, signal } from '@angular/core';
import { Product } from '../models/plaza-vea.model';

export type StoreSection = 'supermercado' | 'electrohogar';

const SUPERMARKET_KEYS = new Set([
  'supermercado',
  'super',
  'abarrotes',
  'lacteos-y-huevos',
  'bebidas',
  'carnes-y-aves',
  'frutas-y-verduras',
  'panaderia-y-pasteleria',
]);

@Injectable({
  providedIn: 'root',
})
export class StoreContextService {
  readonly activeStore = signal<StoreSection | null>(null);

  resolveStoreFromKey(key?: string | null): StoreSection {
    if (!key) return 'supermercado';
    return SUPERMARKET_KEYS.has(key.toLowerCase()) ? 'supermercado' : 'electrohogar';
  }

  setStore(store: StoreSection | null): void {
    this.activeStore.set(store);
  }

  clearStore(): void {
    this.activeStore.set(null);
  }

  setFromProduct(product: Product): void {
    this.activeStore.set(this.resolveStoreFromKey(product.categorySlug ?? product.category));
  }

  setFromCategory(category?: string | null): void {
    if (!category || category === 'all' || category === 'todos') {
      this.activeStore.set(null);
      return;
    }
    this.activeStore.set(this.resolveStoreFromKey(category));
  }
}
