import { CommonModule } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { Product, ProductService } from '../../core/services/product.service';
import { WishlistService } from '../../core/services/wishlist.service';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  template: `
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
      <div class="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <h1 class="text-2xl font-semibold">All products</h1>
        <div class="flex items-center gap-3">
          <select [(ngModel)]="sort" (ngModelChange)="load()" class="border rounded-md px-3 py-2 text-sm">
            <option value="latest">Latest</option>
            <option value="low">Price: Low to High</option>
            <option value="popular">Popular</option>
          </select>
        </div>
      </div>

      <div class="mt-6 grid grid-cols-1 sm:grid-cols-4 gap-6">
        <aside class="sm:col-span-1 space-y-4">
          <div>
            <label class="text-sm font-medium">Category</label>
            <select [(ngModel)]="filters.categoryId" (ngModelChange)="load()" class="mt-1 w-full border rounded-md px-3 py-2 text-sm">
              <option [ngValue]="undefined">All</option>
              <option *ngFor="let c of categories()" [ngValue]="c.id">{{ c.name }}</option>
            </select>
          </div>
          <div>
            <label class="text-sm font-medium">Color</label>
            <input [(ngModel)]="filters.color" (ngModelChange)="load()" class="mt-1 w-full border rounded-md px-3 py-2 text-sm" placeholder="e.g. black" />
          </div>
          <div>
            <label class="text-sm font-medium">Size</label>
            <input [(ngModel)]="filters.size" (ngModelChange)="load()" class="mt-1 w-full border rounded-md px-3 py-2 text-sm" placeholder="e.g. M" />
          </div>
          <div>
            <label class="text-sm font-medium">Max Price</label>
            <input type="number" [(ngModel)]="filters.maxPrice" (ngModelChange)="load()" class="mt-1 w-full border rounded-md px-3 py-2 text-sm" />
          </div>
        </aside>

        <section class="sm:col-span-3">
          <div class="grid grid-cols-2 md:grid-cols-3 gap-6">
            <a *ngFor="let p of products()" [routerLink]="['/products', p.id]" class="group block">
              <div class="relative aspect-square rounded-lg bg-gray-100 overflow-hidden">
                <img [src]="p.images[0]" (error)="imgError($event)" referrerpolicy="no-referrer" alt="" class="h-full w-full object-cover group-hover:scale-105 transition" />
                <button
                  type="button"
                  (click)="toggleWishlist(p.id); $event.preventDefault(); $event.stopPropagation();"
                  class="absolute top-2 right-2 inline-flex items-center justify-center rounded-full bg-white/90 hover:bg-white shadow px-2.5 py-2"
                  [attr.aria-pressed]="wishlistIds().includes(p.id)"
                  [attr.aria-label]="wishlistIds().includes(p.id) ? 'Remove from wishlist' : 'Add to wishlist'"
                  title="{{ wishlistIds().includes(p.id) ? 'Remove from wishlist' : 'Add to wishlist' }}"
                >
                  <svg [attr.fill]="wishlistIds().includes(p.id) ? '#e11d48' : 'none'" stroke="#e11d48" stroke-width="1.8" viewBox="0 0 24 24" width="18" height="18">
                    <path d="M12 21s-6.716-4.167-9.108-7.692C.082 10.63 2.03 6 6.348 6c2.038 0 3.403 1.26 3.652 1.517C10.25 7.26 11.616 6 13.652 6 17.97 6 19.918 10.63 21.108 13.308 18.716 16.833 12 21 12 21z" stroke-linecap="round" stroke-linejoin="round"/>
                  </svg>
                </button>
              </div>
              <div class="mt-2 text-sm">
                <div class="flex items-center justify-between">
                  <p class="font-medium">{{ p.name }}</p>
                  <span class="text-gray-900 font-semibold">{{ p.price | currency:'USD':'symbol':'1.2-2' }}</span>
                </div>
                <p class="text-gray-500">Rating {{ p.rating }}</p>
              </div>
            </a>
          </div>
        </section>
      </div>
    </div>
  `,
})
export class ProductsComponent {
  private readonly productService = inject(ProductService);
  private readonly wishlist = inject(WishlistService);
  readonly products = signal<Product[]>([]);
  readonly categories = signal<{ id: number; name: string }[]>([]);
  readonly wishlistIds = this.wishlist.productIds;

  sort: 'latest' | 'low' | 'popular' = 'latest';
  filters: any = { categoryId: undefined, color: '', size: '', maxPrice: undefined };

  constructor() {
    this.productService.getCategories().subscribe((c) => this.categories.set(c));
    this.load();
  }

  load() {
    this.productService.getProducts().subscribe((items) => {
      let list = [...items];
      if (this.filters.categoryId) list = list.filter((p) => p.categoryId === this.filters.categoryId);
      if (this.filters.color) list = list.filter((p) => p.colors.includes(this.filters.color));
      if (this.filters.size) list = list.filter((p) => p.sizes.includes(this.filters.size));
      if (this.filters.maxPrice) list = list.filter((p) => p.price <= +this.filters.maxPrice);
      if (this.sort === 'low') list.sort((a, b) => a.price - b.price);
      if (this.sort === 'popular') list.sort((a, b) => b.rating - a.rating);
      this.products.set(list);
    });
  }

  imgError(ev: Event) {
    const img = ev.target as HTMLImageElement;
    if (img && !img.getAttribute('data-fallback')) {
      img.src = 'https://placehold.co/800x800?text=Image';
      img.setAttribute('data-fallback', '1');
    }
  }

  toggleWishlist(productId: number) {
    this.wishlist.toggle(productId);
  }
}


