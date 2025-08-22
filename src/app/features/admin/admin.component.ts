import { CommonModule } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Product, ProductService } from '../../core/services/product.service';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
      <h1 class="text-2xl font-semibold">Admin Dashboard</h1>
      <div class="mt-6 grid md:grid-cols-3 gap-8">
        <section class="md:col-span-2">
          <div class="flex items-center justify-between">
            <h2 class="font-semibold">Products</h2>
            <button (click)="create()" class="text-sm rounded-md border px-3 py-1.5">New</button>
          </div>
          <div class="mt-4 space-y-2">
            <div *ngFor="let p of products()" class="p-3 rounded border bg-white flex items-center justify-between">
              <div class="flex items-center gap-3">
                <img [src]="p.images[0]" class="h-10 w-10 rounded object-cover" />
                <div>
                  <p class="font-medium">{{ p.name }}</p>
                  <p class="text-sm text-gray-600">{{ p.price | currency:'USD':'symbol':'1.2-2' }}</p>
                </div>
              </div>
              <div class="flex items-center gap-2">
                <button class="text-sm underline" (click)="edit(p)">Edit</button>
                <button class="text-sm text-rose-600 underline" (click)="remove(p)">Delete</button>
              </div>
            </div>
          </div>
        </section>
        <aside class="space-y-4">
          <div class="p-4 rounded border bg-white">
            <h2 class="font-semibold">Analytics (mock)</h2>
            <p class="mt-2 text-sm text-gray-600">Total products: {{ products().length }}</p>
          </div>
        </aside>
      </div>
    </div>
  `,
})
export class AdminComponent {
  private readonly productService = inject(ProductService);
  readonly products = signal<Product[]>([]);

  constructor() {
    this.load();
  }

  load() {
    this.productService.getProducts().subscribe((p) => this.products.set(p));
  }

  create() {
    alert('Create product (mock)');
  }

  edit(p: Product) {
    alert('Edit product #' + p.id + ' (mock)');
  }

  remove(p: Product) {
    alert('Delete product #' + p.id + ' (mock)');
  }
}


