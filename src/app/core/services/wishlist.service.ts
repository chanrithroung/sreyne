import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class WishlistService {
  private readonly storageKey = 'sreyne_wishlist_v1';
  readonly productIds = signal<number[]>(this.load());

  private load(): number[] {
    try {
      const raw = localStorage.getItem(this.storageKey);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  private persist(): void {
    localStorage.setItem(this.storageKey, JSON.stringify(this.productIds()));
  }

  toggle(productId: number): void {
    const set = new Set(this.productIds());
    if (set.has(productId)) set.delete(productId);
    else set.add(productId);
    this.productIds.set(Array.from(set));
    this.persist();
  }
}


