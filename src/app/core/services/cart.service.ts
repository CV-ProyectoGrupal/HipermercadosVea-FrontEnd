import { Injectable, computed, inject, signal } from '@angular/core';
import { Observable } from 'rxjs';
import { Product } from '../models/plaza-vea.model';
import { Carrito, Cotizacion, ModalidadEntrega } from '../interfaces/carrito.interface';
import { CarritoApiService } from './carrito-api.service';
import { GeografiaService } from './geografia.service';

export interface CartItem {
  product: Product;
  quantity: number;
  skuId: number;
}

const STORAGE_KEY = 'pv_cart';

interface StoredCart {
  cartId: number;
  distritoId: number;
  token: string | null;
  items: CartItem[];
}

const DEFAULT_NEGOCIO_ID = 1;
const DEFAULT_MODALIDAD: ModalidadEntrega = 'express';

@Injectable({ providedIn: 'root' })
export class CartService {
  private readonly api = inject(CarritoApiService);
  private readonly geografia = inject(GeografiaService);

  private readonly _items = signal<CartItem[]>([]);
  readonly items = this._items.asReadonly();

  readonly cartId = signal<number | null>(null);
  readonly distritoId = signal<number | null>(null);
  readonly token = signal<string | null>(null);
  readonly cupones = signal<string[]>([]);
  readonly cotizacion = signal<Cotizacion | null>(null);
  readonly syncing = signal(false);
  readonly error = signal<string | null>(null);

  readonly totalItems = computed(() => this._items().reduce((acc, i) => acc + i.quantity, 0));
  readonly totalPrice = computed(() => {
    const c = this.cotizacion();
    if (c) return c.total;
    return this._items().reduce((acc, i) => acc + i.product.onlinePrice * i.quantity, 0);
  });

  constructor() {
    this.restore();
  }

  addToCart(product: Product) {
    const skuId = product.skuId;
    if (!skuId) {
      this.addLocal(product, 1);
      return;
    }
    this.ensureCart(() => {
      const current = this._items().find((i) => i.skuId === skuId);
      const cantidad = (current?.quantity ?? 0) + 1;
      this.sync(
        this.api.agregarLinea(this.cartId()!, { skuId, cantidad }, this.token()),
        product,
      );
    });
  }

  increment(productId: string) {
    const item = this._items().find((i) => i.product.id === productId);
    if (!item) return;
    if (!this.cartId()) {
      this.addLocal(item.product, 1);
      return;
    }
    const cantidad = item.quantity + 1;
    this.sync(
      this.api.cambiarCantidad(this.cartId()!, item.skuId, { skuId: item.skuId, cantidad }, this.token()),
      item.product,
    );
  }

  decrement(productId: string) {
    const item = this._items().find((i) => i.product.id === productId);
    if (!item) return;
    if (!this.cartId()) {
      this.decrementLocal(productId);
      return;
    }
    const cantidad = item.quantity - 1;
    if (cantidad <= 0) {
      this.remove(productId);
      return;
    }
    this.sync(
      this.api.cambiarCantidad(this.cartId()!, item.skuId, { skuId: item.skuId, cantidad }, this.token()),
      item.product,
    );
  }

  remove(productId: string) {
    const item = this._items().find((i) => i.product.id === productId);
    if (!item) return;
    if (!this.cartId()) {
      this._items.update((list) => list.filter((i) => i.product.id !== productId));
      return;
    }
    this.syncing.set(true);
    this.api.quitarLinea(this.cartId()!, item.skuId, this.token()).subscribe({
      next: (cart) => this.applyCart(cart),
      error: (err) => this.fail(err),
    });
  }

  aplicarCupon(codigo: string) {
    const id = this.cartId();
    if (!id || !codigo.trim()) return;
    this.syncing.set(true);
    this.api.aplicarCupon(id, { codigo: codigo.trim() }, this.token()).subscribe({
      next: (cart) => {
        this.applyCart(cart);
        this.loadCotizacion();
      },
      error: (err) => this.fail(err),
    });
  }

  quitarCupon(codigo: string) {
    const id = this.cartId();
    if (!id) return;
    this.syncing.set(true);
    this.api.quitarCupon(id, codigo, this.token()).subscribe({
      next: (cart) => {
        this.applyCart(cart);
        this.loadCotizacion();
      },
      error: (err) => this.fail(err),
    });
  }

  loadCotizacion(medioPagoId?: number | null) {
    const id = this.cartId();
    if (!id) return;
    this.api.cotizar(id, this.token(), medioPagoId).subscribe({
      next: (c) => {
        this.cotizacion.set(c);
        this.applyPrices(c);
      },
      error: () => this.cotizacion.set(null),
    });
  }

  refresh() {
    const id = this.cartId();
    if (!id) return;
    this.api.ver(id, this.token()).subscribe({
      next: (cart) => this.applyCart(cart),
      error: () => {
        this.clearStored();
      },
    });
  }

  vaciar() {
    this.clearStored();
    this.error.set(null);
  }

  private ensureCart(then: () => void) {
    if (this.cartId()) {
      then();
      return;
    }
    this.syncing.set(true);
    this.geografia.distritoConCobertura(DEFAULT_NEGOCIO_ID).subscribe({
      next: (distritoId) => this.crearCarrito(distritoId, then),
      error: (err) => this.fail(err),
    });
  }

  private crearCarrito(distritoId: number, then: () => void) {
    this.api
      .crear({
        negocioId: DEFAULT_NEGOCIO_ID,
        distritoId,
        modalidad: DEFAULT_MODALIDAD,
      })
      .subscribe({
        next: (res) => {
          this.cartId.set(res.id);
          this.distritoId.set(res.distritoId);
          this.token.set(res.tokenAnonimo);
          this.saveStored({
            cartId: res.id,
            distritoId: res.distritoId,
            token: res.tokenAnonimo,
            items: this._items(),
          });
          this.syncing.set(false);
          then();
        },
        error: (err) => this.fail(err),
      });
  }

  private sync(obs: Observable<Carrito>, product: Product) {
    this.syncing.set(true);
    obs.subscribe({
      next: (cart) => {
        this.mergeProduct(product);
        this.applyCart(cart);
      },
      error: (err) => this.fail(err),
    });
  }

  private applyCart(cart: Carrito) {
    this.error.set(null);
    this.cupones.set(cart.cupones);
    const current = this._items();
    const next: CartItem[] = cart.lineas.map((l) => {
      const existing = current.find((i) => i.skuId === l.skuId);
      const product: Product =
        existing?.product ?? {
          id: String(l.skuId),
          skuId: l.skuId,
          sku: l.codigo ?? undefined,
          name: l.nombre ?? `SKU ${l.skuId}`,
          brand: '',
          imageUrl: '',
          regularPrice: 0,
          onlinePrice: 0,
          category: 'supermercado',
        };
      return { product: { ...product, name: l.nombre ?? product.name }, quantity: l.cantidad, skuId: l.skuId };
    });
    this._items.set(next);
    this.syncing.set(false);
    this.persist();
    this.loadCotizacion();
  }

  private mergeProduct(product: Product) {
    const skuId = product.skuId;
    if (!skuId) return;
    this._items.update((list) => {
      const idx = list.findIndex((i) => i.skuId === skuId);
      if (idx === -1) return [...list, { product, quantity: 0, skuId }];
      const copy = [...list];
      copy[idx] = { ...copy[idx], product };
      return copy;
    });
  }

  private addLocal(product: Product, qty: number) {
    this._items.update((list) => {
      const existing = list.find((i) => i.product.id === product.id);
      if (existing) {
        return list.map((i) =>
          i.product.id === product.id ? { ...i, quantity: i.quantity + qty } : i,
        );
      }
      return [...list, { product, quantity: qty, skuId: product.skuId ?? -1 }];
    });
  }

  private decrementLocal(productId: string) {
    this._items.update((list) =>
      list
        .map((i) => (i.product.id === productId ? { ...i, quantity: i.quantity - 1 } : i))
        .filter((i) => i.quantity > 0),
    );
  }

  private applyPrices(c: Cotizacion) {
    this._items.update((list) =>
      list.map((item) => {
        const line = c.lineas.find((l) => l.skuId === item.skuId);
        if (!line) return item;
        return {
          ...item,
          product: {
            ...item.product,
            name: item.product.name || line.nombre,
            sku: item.product.sku || line.codigo,
            regularPrice: line.precioUnitario,
            onlinePrice: line.precioUnitario - line.descuentoUnitario,
          },
        };
      }),
    );
  }

  private fail(err: unknown) {
    const msg =
      typeof err === 'object' && err !== null && 'error' in err
        ? String((err as { error?: { mensaje?: string; message?: string } }).error?.mensaje ?? (err as { error?: { message?: string } }).error?.message ?? 'Error de carrito')
        : 'Error de carrito';
    this.error.set(msg);
    this.syncing.set(false);
  }

  private restore() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const stored = JSON.parse(raw) as StoredCart;
      if (stored.cartId && stored.distritoId) {
        this.cartId.set(stored.cartId);
        this.distritoId.set(stored.distritoId);
        this.token.set(stored.token ?? null);
        if (stored.items?.length) this._items.set(stored.items);
        this.refresh();
      } else {
        this.clearStored();
      }
    } catch {
      this.clearStored();
    }
  }

  private saveStored(value: StoredCart) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(value));
  }

  private persist() {
    const id = this.cartId();
    const distritoId = this.distritoId();
    if (!id || !distritoId) return;
    this.saveStored({ cartId: id, distritoId, token: this.token(), items: this._items() });
  }

  private clearStored() {
    localStorage.removeItem(STORAGE_KEY);
    this.cartId.set(null);
    this.distritoId.set(null);
    this.token.set(null);
    this._items.set([]);
    this.cupones.set([]);
    this.cotizacion.set(null);
  }
}




