import { Component, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ProductService, Product } from '../../core/services/product.service';
import { CartService } from '../../core/services/cart.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <section class="relative overflow-hidden">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div class="grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <h1 class="text-4xl sm:text-5xl font-bold tracking-tight">Elevate your daily essentials</h1>
            <p class="mt-4 text-gray-600 max-w-prose">Minimalist, durable, and comfortable designs crafted for modern life.</p>
            <div class="mt-8 flex gap-3">
              <a routerLink="/products" class="inline-flex items-center rounded-md bg-gray-900 px-4 py-2 text-white">Shop now</a>
              <a routerLink="/products" class="inline-flex items-center rounded-md border px-4 py-2">Browse</a>
            </div>
          </div>
          <div class="aspect-[4/3] rounded-2xl bg-gray-200">
            <img src="https://zandokh.com/image/catalog/banner/2025/ZANDO/Category%20lifestyle,%20sportlife,%20smartcasual/July/1.jpg" alt="">
          </div>
        </div>
      </div>
    </section>

    <section class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
      <h2 class="text-xl font-semibold">Featured</h2>
      <div class="mt-6 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
        <div *ngFor="let p of featured().slice(0, 8)" class="group block">
          <a [routerLink]="['/products', p.id]" class="block">
            <div class="aspect-square rounded-lg bg-gray-100 overflow-hidden">
              <img [src]="p.images[0]" (error)="imgError($event)" referrerpolicy="no-referrer" alt="" class="h-full w-full object-cover group-hover:scale-105 transition" />
            </div>
            <div class="mt-2 text-sm">
              <div class="flex items-center justify-between">
                <p class="font-medium">{{ p.name }}</p>
                <span class="text-gray-900 font-semibold">{{ p.price | currency:'USD':'symbol':'1.2-2' }}</span>
              </div>
              <p class="text-gray-500">Rating {{ p.rating }}</p>
            </div>
          </a>
          <button
            (click)="$event.stopPropagation(); addToCart(p)"
            [disabled]="isInCart(p)"
            class="mt-2 inline-flex items-center rounded-md px-3 py-1.5 text-white text-sm bg-gray-900 disabled:bg-gray-400 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {{ isInCart(p) ? 'Added' : 'Add to cart' }}
          </button>
        </div>
      </div>
    </section>

    <section class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
      <h2 class="text-xl font-semibold">Categories</h2>
      <div class="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-6">
        <a *ngFor="let c of categories()" [routerLink]="['/products']" [queryParams]="{ categoryId: c.id }" class="p-4 rounded-lg border bg-white hover:shadow">
          {{ c.name }}
        </a>
      </div>
    </section>
  `,
})
export class HomeComponent {
  private readonly productService = inject(ProductService);
  private readonly cart = inject(CartService);

  readonly featured = signal<Product[]>([]);
  readonly categories = signal<{ id: number; name: string }[]>([]);

  constructor() {
    this.productService.getProducts().subscribe((p) => this.featured.set(p));
    this.productService.getCategories().subscribe((c) => this.categories.set(c));
  }

  addToCart(p: Product): void {
    this.cart.add({ product: p, quantity: 1 });
  }

  isInCart(p: Product): boolean {
    return this.cart.items().some((i) => i.product.id === p.id);
  }

  imgError(ev: Event) {
    const img = ev.target as HTMLImageElement;
    if (img && !img.getAttribute('data-fallback')) {
      img.src = 'https://placehold.co/800x800?text=Image';
      img.setAttribute('data-fallback', '1');
    }
  }
}


