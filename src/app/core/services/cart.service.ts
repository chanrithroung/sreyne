import { Injectable, signal } from '@angular/core';
import { Product } from './product.service';

export interface CartItem {
  product: Product;
  quantity: number;
  selectedColor?: string;
  selectedSize?: string;
}

@Injectable({ providedIn: 'root' })
export class CartService {
  private readonly storageKey = 'sreyne_cart_v1';
  readonly items = signal<CartItem[]>(this.load());

  private load(): CartItem[] {
    try {
      const raw = localStorage.getItem(this.storageKey);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  private persist(): void {
    localStorage.setItem(this.storageKey, JSON.stringify(this.items()));
  }

  add(item: CartItem): void {
    const current = this.items();
    const idx = current.findIndex(
      (i) => i.product.id === item.product.id && i.selectedColor === item.selectedColor && i.selectedSize === item.selectedSize
    );
    if (idx >= 0) {
      current[idx].quantity += item.quantity;
      this.items.set([...current]);
    } else {
      this.items.set([...current, item]);
    }
    this.persist();
  }

  updateQuantity(productId: number, quantity: number, selectedColor?: string, selectedSize?: string): void {
    this.items.update((arr) => {
      return arr.map((i) =>
        i.product.id === productId && i.selectedColor === selectedColor && i.selectedSize === selectedSize
          ? { ...i, quantity }
          : i
      );
    });
    this.persist();
  }

  remove(productId: number, selectedColor?: string, selectedSize?: string): void {
    this.items.update((arr) => arr.filter((i) => !(i.product.id === productId && i.selectedColor === selectedColor && i.selectedSize === selectedSize)));
    this.persist();
  }

  clear(): void {
    this.items.set([]);
    this.persist();
  }

  getSubtotal(): number {
    return this.items().reduce((sum, i) => sum + i.product.price * i.quantity, 0);
  }
}


