import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CartService } from '../../core/services/cart.service';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  template: `
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
      <h1 class="text-2xl font-semibold">Shopping Cart</h1>

      <div class="mt-6" *ngIf="cart.items().length === 0; else hasItems">
        <div class="rounded-xl border bg-white p-10 text-center shadow-sm">
          <div class="mx-auto h-16 w-16 rounded-full bg-gray-100 flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" class="h-8 w-8 text-gray-500"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437m0 0L6.75 12.75m-1.644-7.478h12.39c.904 0 1.542.87 1.282 1.736l-1.518 5.06a1.35 1.35 0 01-1.282.964H7.146m0 0L6.3 16.273c-.144.574.29 1.127.88 1.127h12.32"/></svg>
          </div>
          <p class="mt-4 text-gray-600">Your cart is empty.</p>
          <a routerLink="/products" class="mt-6 inline-flex items-center rounded-md bg-gray-900 px-4 py-2 text-white">Continue shopping</a>
        </div>
      </div>

      <ng-template #hasItems>
        <div class="grid md:grid-cols-3 gap-8">
          <section class="md:col-span-2 space-y-4">
            <div *ngFor="let item of cart.items()" class="flex gap-4 p-4 rounded-xl border bg-white shadow-sm">
              <a [routerLink]="['/products', item.product.id]" class="h-24 w-24 rounded-lg bg-gray-100 overflow-hidden">
                <img [src]="item.product.images[0]" referrerpolicy="no-referrer" class="h-full w-full object-cover" />
              </a>
              <div class="flex-1">
                <div class="flex items-start justify-between">
                  <a [routerLink]="['/products', item.product.id]" class="font-medium hover:underline">{{ item.product.name }}</a>
                  <button class="inline-flex h-8 w-8 items-center justify-center rounded-md text-gray-500 hover:text-rose-600" (click)="cart.remove(item.product.id, item.selectedColor, item.selectedSize)" aria-label="Remove">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" class="h-4 w-4"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M6 7h12M9 7V5a2 2 0 012-2h2a2 2 0 012 2v2m1 0v12a2 2 0 01-2 2H8a2 2 0 01-2-2V7m3 4v6m4-6v6"/></svg>
                  </button>
                </div>
                <div class="mt-1 text-xs text-gray-500" *ngIf="item.selectedColor || item.selectedSize">
                  <span *ngIf="item.selectedColor">Color: {{ item.selectedColor }}</span>
                  <span *ngIf="item.selectedSize" class="ml-2">Size: {{ item.selectedSize }}</span>
                </div>
                <div class="mt-3 flex items-center justify-between">
                  <div class="inline-flex items-center rounded-md border">
                    <button class="h-9 w-9" (click)="decrement(item)" aria-label="Decrease">−</button>
                    <input type="number" min="1" [ngModel]="item.quantity" (ngModelChange)="onQuantityInput(item, $event)" class="w-16 text-center outline-none" />
                    <button class="h-9 w-9" (click)="increment(item)" aria-label="Increase">+</button>
                  </div>
                  <div class="text-right">
                    <div class="text-sm text-gray-500">Unit: {{ item.product.price | currency:'USD':'symbol':'1.2-2' }}</div>
                    <div class="font-semibold">{{ (item.product.price * item.quantity) | currency:'USD':'symbol':'1.2-2' }}</div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <aside>
            <div class="p-5 rounded-xl border bg-white shadow-sm md:sticky md:top-20">
              <h2 class="font-semibold text-lg">Order Summary</h2>
              <div class="mt-4 space-y-2 text-sm">
                <div class="flex items-center justify-between"><span>Subtotal</span><span>{{ cart.getSubtotal() | currency:'USD':'symbol':'1.2-2' }}</span></div>
                <div class="flex items-center justify-between"><span>Shipping</span><span class="text-green-700">Free</span></div>
                <div class="flex items-center justify-between border-t pt-2 font-semibold"><span>Total</span><span>{{ cart.getSubtotal() | currency:'USD':'symbol':'1.2-2' }}</span></div>
              </div>
              <a routerLink="/checkout" class="mt-4 inline-flex w-full items-center justify-center rounded-md bg-gray-900 px-4 py-2 text-white">Checkout</a>
              <a routerLink="/products" class="mt-2 inline-flex w-full items-center justify-center rounded-md border px-4 py-2">Continue shopping</a>
            </div>
          </aside>
        </div>
      </ng-template>
    </div>
  `,
})
export class CartComponent {
  readonly cart = inject(CartService);

  increment(item: any) {
    this.cart.updateQuantity(item.product.id, item.quantity + 1, item.selectedColor, item.selectedSize);
  }

  decrement(item: any) {
    const next = Math.max(1, (item.quantity ?? 1) - 1);
    this.cart.updateQuantity(item.product.id, next, item.selectedColor, item.selectedSize);
  }

  onQuantityInput(item: any, value: any) {
    const parsed = Number(value);
    const next = Number.isFinite(parsed) ? Math.max(1, Math.trunc(parsed)) : 1;
    this.cart.updateQuantity(item.product.id, next, item.selectedColor, item.selectedSize);
  }
}


