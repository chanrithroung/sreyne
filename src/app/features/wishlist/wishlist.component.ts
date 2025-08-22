import { CommonModule } from '@angular/common';
import { Component, effect, inject, signal } from '@angular/core';
import { RouterModule } from '@angular/router';
import { Product, ProductService } from '../../core/services/product.service';
import { WishlistService } from '../../core/services/wishlist.service';

@Component({
  selector: 'app-wishlist',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
      <h1 class="text-2xl font-semibold">Wishlist</h1>
      <div class="mt-6 grid grid-cols-2 md:grid-cols-4 gap-6">
        <a *ngFor="let p of products()" [routerLink]="['/products', p.id]" class="group block">
          <div class="relative aspect-square rounded-lg bg-gray-100 overflow-hidden">
            <img [src]="p.images[0]" (error)="imgError($event)" referrerpolicy="no-referrer" alt="" class="h-full w-full object-cover group-hover:scale-105 transition" />
            <button
              type="button"
              (click)="remove(p.id); $event.preventDefault(); $event.stopPropagation();"
              class="absolute top-2 right-2 inline-flex items-center rounded-md bg-white/90 hover:bg-white shadow px-2.5 py-1.5 text-xs"
            >
              Remove
            </button>
          </div>
          <div class="mt-2 text-sm flex items-center justify-between">
            <p class="font-medium">{{ p.name }}</p>
            <span class="text-gray-900 font-semibold">{{ p.price | currency:'USD':'symbol':'1.2-2' }}</span>
          </div>
        </a>
      </div>
    </div>
  `,
})
export class WishlistComponent {
  private readonly productService = inject(ProductService);
  private readonly wishlist = inject(WishlistService);
  readonly products = signal<Product[]>([]);

  constructor() {
    this.load();
    effect(() => {
      // track wishlist ids to rerun load when they change
      this.wishlist.productIds();
      this.load();
    });
  }

  private load() {
    this.productService.getProducts().subscribe((items) => {
      const ids = new Set(this.wishlist.productIds());
      this.products.set(items.filter((p) => ids.has(p.id)));
    });
  }

  imgError(ev: Event) {
    const img = ev.target as HTMLImageElement;
    if (img && !img.getAttribute('data-fallback')) {
      img.src = 'https://placehold.co/800x800?text=Image';
      img.setAttribute('data-fallback', '1');
    }
  }

  remove(productId: number) {
    this.wishlist.toggle(productId);
  }
}


