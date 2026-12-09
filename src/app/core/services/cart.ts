import { Injectable, computed, effect, signal } from '@angular/core';
import { Product } from '../models/product';

export interface CartItem {
  product: Product;
  qty: number;
}

const STORAGE_KEY = 'shop-cart';

@Injectable({ providedIn: 'root' })
export class CartService {
  private readonly _items = signal<CartItem[]>(this.load());

  readonly items = this._items.asReadonly();

  readonly count = computed(() =>
    this._items().reduce((sum, i) => sum + i.qty, 0)
  );

  readonly total = computed(() =>
    this._items().reduce((sum, i) => sum + i.product.price * i.qty, 0)
  );

  constructor() {
    effect(() => {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(this._items()));
      } catch {}
    });
  }

  add(product: Product) {
    this._items.update(list => {
      const found = list.find(i => i.product.id === product.id);
      if (found) {
        return list.map(i =>
          i.product.id === product.id && i.qty < product.stock
            ? { ...i, qty: i.qty + 1 }
            : i
        );
      }
      return [...list, { product, qty: 1 }];
    });
  }

  setQty(id: number, qty: number) {
    if (qty <= 0) {
      this.remove(id);
      return;
    }
    this._items.update(list =>
      list.map(i =>
        i.product.id === id ? { ...i, qty: Math.min(qty, i.product.stock) } : i
      )
    );
  }

  remove(id: number) {
    this._items.update(list => list.filter(i => i.product.id !== id));
  }

  clear() {
    this._items.set([]);
  }

  private load(): CartItem[] {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]');
    } catch {
      return [];
    }
  }
}